export const LINKEDIN = "https://www.linkedin.com/in/enzo-guerreiro-568a4b233/";
export const BEHANCE = "https://behance.net/raajzkai";
export const TIKTOK = "https://tiktok.com/@zacc.an";

/** Same number printed on the resumes. */
const WHATSAPP_NUMBER = "5561993697001";

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
