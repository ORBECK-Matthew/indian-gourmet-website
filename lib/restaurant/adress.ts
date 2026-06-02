export function getCityFromAddress(address: string): string {
  const parts = address.split(",");

  return parts[1]?.trim() ?? parts[0]?.trim() ?? address;
}
