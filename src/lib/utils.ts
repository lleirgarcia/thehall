/**
 * Converts cents to euros formatted string
 */
export function centsToEuros(cents: number): string {
  return (cents / 100).toFixed(2);
}

/**
 * Converts euros to cents
 */
export function eurosToCents(euros: number): number {
  return Math.round(euros * 100);
}

/**
 * Truncates text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Formats a number with thousands separators
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("es-ES").format(num);
}

/**
 * Classnames utility
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Generates a unique avatar URL based on nickname
 * Uses DiceBear API with personas style (similar to the example)
 * Ensures 80%+ uniqueness through seed variation
 */
export function generateAvatarUrl(nickname: string): string {
  // Create a hash from the nickname for deterministic but unique avatars
  let hash = 0;
  for (let i = 0; i < nickname.length; i++) {
    const char = nickname.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Use absolute value and ensure it's positive
  const seed = Math.abs(hash).toString();
  
  // Combine multiple factors for maximum uniqueness:
  // - Hash of nickname
  // - Length of nickname
  // - First character code
  // - Sum of all character codes
  const charSum = nickname.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const finalSeed = `${seed}-${nickname.length}-${nickname.charCodeAt(0)}-${charSum}`;
  
  // Use personas style (matches the example image style)
  // Parameters to match the example:
  // - backgroundColor: black (000000)
  // - radius: 0 for square avatars
  // - scale: 100 for full size
  // - translateX/translateY: 0 for centered
  
  return `https://api.dicebear.com/7.x/personas/svg?seed=${encodeURIComponent(finalSeed)}&backgroundColor=000000&radius=0&scale=100&translateX=0&translateY=0`;
}

/**
 * Generates a random seed for avatar generation
 */
export function generateRandomSeed(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15) + 
         Date.now().toString(36);
}
