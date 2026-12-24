// Numarayı değiştirmek için bu satırı güncellemek yeterli
const PHONE_NUMBER = "0530 935 88 95";
const WHATSAPP_MESSAGE =
  "Merhaba, web siteniz üzerinden ulaşıyorum. Hizmetleriniz hakkında bilgi almak istiyorum.";

function normalize(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  // Yerel yazımları (05xx... veya 5xx...) ülke koduyla tamamla
  if (digits.length === 11 && digits.startsWith("0")) return `9${digits}`;
  if (digits.length === 10 && digits.startsWith("5")) return `90${digits}`;
  return digits;
}

function format(digits: string) {
  const tr = digits.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return tr ? `+90 ${tr.slice(1).join(" ")}` : `+${digits}`;
}

const digits = normalize(PHONE_NUMBER);

// Numara boşsa null döner ve telefon/WhatsApp alanları gizlenir
export const phone = digits
  ? {
      display: format(digits),
      telUrl: `tel:+${digits}`,
      whatsappUrl: `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    }
  : null;
