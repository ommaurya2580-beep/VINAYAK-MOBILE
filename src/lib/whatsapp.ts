export const STORE_WHATSAPP_NUMBER = "919616931943";

export function buildSmartphoneWhatsAppUrl(params: {
  brand: string;
  model: string;
  ram: string;
  storage: string;
  colour?: string;
}): string {
  const fullName = params.model.toLowerCase().startsWith(params.brand.toLowerCase())
    ? params.model
    : `${params.brand} ${params.model}`;

  const lines = [
    "Hello Vinayak Mobile,",
    "",
    "I am interested in purchasing:",
    "",
    `Product: ${fullName}`,
    `RAM: ${params.ram}`,
    `Storage: ${params.storage}`,
  ];

  if (params.colour) {
    lines.push(`Colour: ${params.colour}`);
  }

  lines.push("", "Please share the latest price and availability.");

  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
