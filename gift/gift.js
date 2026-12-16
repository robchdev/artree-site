import { decodeGift } from './payload.mjs';
const copy = {
  it: ["🎁 Hai ricevuto un regalo di Natale!", "Da: ", "Apri il regalo nell’app", "Scarica AR Tree gratis", "Dopo averla installata, torna qui e tocca di nuovo “Apri il regalo nell’app”.", "Il regalo resta nel link. Non lo salviamo. Condividi il link solo con chi vuoi.", "Questo regalo si apre il 25 dicembre. Il messaggio è una sorpresa!", "Questo link è incompleto o non supportato. Chiedi al mittente di inviarlo di nuovo.", "Sto controllando il regalo…"],
  en: ["🎁 You received a Christmas gift!", "From: ", "Open your gift in the app", "Download AR Tree for free", "After installing, return here and tap “Open your gift in the app” again.", "Your gift stays in the link. We don’t save it. Share the link only with people you choose.", "This gift opens on December 25. The message is a surprise!", "This link is incomplete or unsupported. Ask the sender to send it again.", "Checking your gift…"],
  es: ["🎁 ¡Has recibido un regalo de Navidad!", "De: ", "Abre el regalo en la app", "Descarga AR Tree gratis", "Después de instalarla, vuelve aquí y toca de nuevo “Abre el regalo en la app”.", "El regalo permanece en el enlace. No lo guardamos. Comparte el enlace solo con quien quieras.", "Este regalo se abre el 25 de diciembre. ¡El mensaje es una sorpresa!", "Este enlace está incompleto o no es compatible. Pide al remitente que lo envíe de nuevo.", "Comprobando tu regalo…"],
  fr: ["🎁 Vous avez reçu un cadeau de Noël !", "De : ", "Ouvrir le cadeau dans l’app", "Télécharger AR Tree gratuitement", "Après l’installation, revenez ici et touchez à nouveau « Ouvrir le cadeau dans l’app ».", "Le cadeau reste dans le lien. Nous ne le stockons pas. Partagez le lien avec les personnes de votre choix.", "Ce cadeau s’ouvre le 25 décembre. Le message est une surprise !", "Ce lien est incomplet ou non pris en charge. Demandez à l’expéditeur de le renvoyer.", "Vérification du cadeau…"],
  de: ["🎁 Du hast ein Weihnachtsgeschenk erhalten!", "Von: ", "Geschenk in der App öffnen", "AR Tree kostenlos laden", "Kehre nach der Installation hierher zurück und tippe erneut auf „Geschenk in der App öffnen“.", "Das Geschenk bleibt im Link. Wir speichern es nicht. Teile den Link nur mit den gewünschten Personen.", "Dieses Geschenk öffnet am 25. Dezember. Die Nachricht ist eine Überraschung!", "Dieser Link ist unvollständig oder wird nicht unterstützt. Bitte den Absender, ihn erneut zu senden.", "Dein Geschenk wird geprüft…"],
  pt: ["🎁 Você recebeu um presente de Natal!", "De: ", "Abra o presente no app", "Baixe AR Tree grátis", "Depois de instalar, volte aqui e toque de novo em “Abra o presente no app”.", "O presente fica no link. Não o salvamos. Compartilhe o link só com quem você quiser.", "Este presente abre em 25 de dezembro. A mensagem é uma surpresa!", "Este link está incompleto ou não é compatível. Peça ao remetente para enviá-lo novamente.", "Conferindo seu presente…"]
};
const language = (navigator.languages?.[0] || navigator.language || 'en').split('-')[0].toLowerCase();
const strings = copy[language] || copy.en;
document.documentElement.lang = copy[language] ? (language === 'pt' ? 'pt-BR' : language) : 'en';
const byId = id => document.getElementById(id);
for (const [id, index] of [['titolo',0],['apri',2],['scarica',3],['installa',4],['privacy',5],['stato',8]]) byId(id).textContent = strings[index];
document.title = strings[0] + ' · AR Tree';
let generation = 0;
async function showGift() {
  const current = ++generation;
  byId('apri').hidden = true; byId('apri').removeAttribute('href'); byId('mittente').hidden = true;
  byId('stato').textContent = strings[8];
  // Read only the fragment. Never fetch, log, persist, or add its data to another HTTP URL.
  const encoded = location.hash.slice(1);
  try {
    const gift = await decodeGift(encoded);
    if (current !== generation) return;
    byId('mittente').textContent = strings[1] + gift.from;
    byId('mittente').hidden = false;
    byId('stato').textContent = strings[6];
    byId('apri').href = 'artree://gift?d=' + encoded;
    byId('apri').hidden = false;
  } catch {
    if (current === generation) byId('stato').textContent = strings[7];
  }
}
window.addEventListener('hashchange', showGift);
showGift();
