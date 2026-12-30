// How customers can order right now.
//
// Online card payments (Yoco) stay off unless the build sets VITE_ONLINE_PAYMENTS=true.
// While off, every order goes through WhatsApp. To test: put a Yoco *test* secret key in
// the create-order function's YOCO_SECRET_KEY, build a preview with VITE_ONLINE_PAYMENTS=true,
// and pay with Yoco's test card. Go live by swapping in the live key and setting the
// variable in the production build.
export const ONLINE_PAYMENTS_ENABLED = import.meta.env.VITE_ONLINE_PAYMENTS === "true";

export const WHATSAPP_NUMBER = "27761328213";
export const WHATSAPP_DISPLAY = "076 132 8213";

export const PAYMENTS_PAUSED_NOTE =
  "Online card payments are temporarily unavailable. Please place your order on WhatsApp and we'll confirm availability, payment and delivery with you directly.";

/** Short reference so Scent Studio can match WhatsApp messages to an order. */
export const orderReference = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "SS-" + Array.from(bytes, (b) => chars[b % chars.length]).join("");
};

export const whatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
