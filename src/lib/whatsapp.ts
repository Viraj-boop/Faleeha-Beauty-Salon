const PHONE = "97334660178";

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_MESSAGES = {
  general: "Hi Faleeha Beauty Salon! I'd like to book a service. 💄",
  hairColor: "Hi! I'd like to book a Hair Color service. 🎨",
  nails: "Hi! I'd like to book a Nails service. 💅",
  waxing: "Hi! I'd like to book a Waxing service. ✨",
  threading: "Hi! I'd like to book a Threading service. 🧵",
  homeService: "Hi! I'd like to book a Home Service. 🏠",
  offer: "Hi! I saw the special offer on your website and want to book! 🔥",
};
