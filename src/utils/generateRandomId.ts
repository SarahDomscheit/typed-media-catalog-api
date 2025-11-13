export function generateRandomId(length: number): number {
  let id = Math.floor(Math.random() * Math.pow(10, length));
  return id;
}
