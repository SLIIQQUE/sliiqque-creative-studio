const body = (subject: string) => `Hello SLIIQQUE, I would like a quote for: ${subject}.`;

/** A WhatsApp link with the enquiry already written. */
export const whatsappQuote = (subject: string) => `https://wa.me/2347041000085?text=${encodeURIComponent(body(subject))}`;

/** An email with the same enquiry already written. */
export const emailQuote = (subject: string) => `mailto:hello@sliiqque.space?subject=${encodeURIComponent(`Quote request: ${subject}`)}&body=${encodeURIComponent(body(subject))}`;
