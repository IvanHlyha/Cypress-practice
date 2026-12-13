export function generateRandomEmail(domain = 'example.com') {
  const uniquePart = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return `test_${uniquePart}@${domain}`;
}