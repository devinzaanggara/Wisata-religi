// WhatsApp Integration Utilities

// Default WhatsApp number (can be changed via admin)
const DEFAULT_WHATSAPP_NUMBER = "6281234567890";

// Default message templates
const DEFAULT_TEMPLATES = {
  general: "Assalamualaikum, saya ingin bertanya tentang paket wisata religi.",
  package: "Assalamualaikum Admin, saya tertarik dengan paket {{nama_paket}}, mohon info lengkap.",
  destination: "Assalamualaikum, saya ingin mengetahui paket wisata ke {{nama_destinasi}}.",
};

/**
 * Generate WhatsApp URL with encoded message
 */
export function generateWhatsAppUrl(
  message: string,
  phoneNumber: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

/**
 * Generate package inquiry message
 */
export function generatePackageMessage(packageName: string): string {
  return DEFAULT_TEMPLATES.package.replace("{{nama_paket}}", packageName);
}

/**
 * Generate destination inquiry message
 */
export function generateDestinationMessage(destinationName: string): string {
  return DEFAULT_TEMPLATES.destination.replace("{{nama_destinasi}}", destinationName);
}

/**
 * Get general inquiry URL
 */
export function getGeneralInquiryUrl(): string {
  return generateWhatsAppUrl(DEFAULT_TEMPLATES.general);
}

/**
 * Get package inquiry URL
 */
export function getPackageInquiryUrl(packageName: string): string {
  const message = generatePackageMessage(packageName);
  return generateWhatsAppUrl(message);
}

/**
 * Get destination inquiry URL
 */
export function getDestinationInquiryUrl(destinationName: string): string {
  const message = generateDestinationMessage(destinationName);
  return generateWhatsAppUrl(message);
}
