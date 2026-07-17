export function isValidPrice(price) {
  return Number(price) > 0;
}

export function isValidText(text) {
  return typeof text === "string" && text.trim().length > 0;
}