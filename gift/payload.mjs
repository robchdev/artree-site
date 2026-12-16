// RFC 1950 zlib + unpadded base64url, shared version-1 contract with the app.
export async function decodeGift(encoded) {
  if (!encoded || encoded.length > 4096 || !/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length % 4 === 1) throw Error('invalid');
  const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - encoded.length % 4) % 4));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  const chunks = []; let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 8192) { await reader.cancel(); throw Error('invalid'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const output = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
  const gift = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(output));
  if (!gift || Array.isArray(gift) || Object.keys(gift).sort().join(',') !== 'from,msg,to,v,wrap' || gift.v !== 1 || !Number.isInteger(gift.wrap) || gift.wrap < 0 || gift.wrap > 3) throw Error('invalid');
  const encoder = new TextEncoder();
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  for (const [key, limit, maxBytes] of [['to',50,400],['from',50,400],['msg',200,6000]]) {
    const text = gift[key];
    if (typeof text !== 'string' || !text.trim() || encoder.encode(text).length > maxBytes ||
      (segmenter ? [...segmenter.segment(text)].length : [...text].length) > limit ||
      /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/u.test(text) || (key !== 'msg' && /[\n\t]/.test(text))) throw Error('invalid');
  }
  return gift;
}
