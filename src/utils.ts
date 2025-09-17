/**
 * Utility functions for STELLA Verifier SDK
 */

import { v4 as uuidv4 } from 'uuid';
import { StellaVerifierError, ERROR_CODES } from './types';

/**
 * Generate a UUID-style App ID that fits within Stellar's 28-character memo limit
 * Format: XXXXXXXXXXXX-XXXX-XXXX (22 characters total)
 */
export function generateAppId(): string {
  const fullUuid = uuidv4().toUpperCase().replace(/-/g, ''); // Remove hyphens: 32 chars
  
  // Take first 20 characters and format as: 12-4-4
  const segment1 = fullUuid.substring(0, 12);  // 12 characters
  const segment2 = fullUuid.substring(12, 16); // 4 characters  
  const segment3 = fullUuid.substring(16, 20); // 4 characters
  
  return `${segment1}-${segment2}-${segment3}`; // Total: 22 characters
}

/**
 * Validate if an App ID is properly formatted and within Stellar memo limits
 */
export function validateAppId(appId: string): boolean {
  if (!appId || typeof appId !== 'string') {
    return false;
  }
  
  // Check length (must be <= 28 for Stellar memos)
  if (appId.length > 28) {
    return false;
  }
  
  // Check basic format (alphanumeric + hyphens)
  return /^[A-Z0-9-]+$/.test(appId);
}

/**
 * Validate if an app name is properly formatted
 */
export function validateAppName(appName: string): boolean {
  if (!appName || typeof appName !== 'string') {
    return false;
  }
  
  // Check length (max 64 characters)
  if (appName.length > 64) {
    return false;
  }
  
  // Check that it's not just whitespace
  if (appName.trim().length === 0) {
    return false;
  }
  
  return true;
}

/**
 * Validate if a Stellar address is properly formatted
 */
export function validateStellarAddress(address: string): boolean {
  if (!address || typeof address !== 'string') {
    return false;
  }
  
  // Check length and format
  if (address.length !== 56 || !address.startsWith('G')) {
    return false;
  }
  
  // Basic character validation (base32)
  return /^[A-Z2-7]+$/.test(address);
}

/**
 * Validate if a transaction hash is properly formatted
 */
export function validateTransactionHash(txHash: string): boolean {
  if (!txHash || typeof txHash !== 'string') {
    return false;
  }
  
  // Transaction hashes are 64 characters, hexadecimal
  if (txHash.length !== 64) {
    return false;
  }
  
  // Check if it's valid hexadecimal
  return /^[a-fA-F0-9]+$/.test(txHash);
}

/**
 * Convert stroops to XLM
 */
export function stroopsToXlm(stroops: string | number | bigint): string {
  const stroopsNum = typeof stroops === 'bigint' ? Number(stroops) : Number(stroops);
  return (stroopsNum / 10000000).toFixed(7);
}

/**
 * Convert XLM to stroops
 */
export function xlmToStroops(xlm: string | number): string {
  const xlmNum = Number(xlm);
  return (xlmNum * 10000000).toString();
}

/**
 * Sleep for a given number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries - 1) {
        break; // Don't wait on the last attempt
      }
      
      // Exponential backoff: 1s, 2s, 4s, etc.
      const delay = baseDelay * Math.pow(2, attempt);
      await sleep(delay);
    }
  }
  
  throw new StellaVerifierError(
    `Operation failed after ${maxRetries} attempts: ${lastError?.message || 'Unknown error'}`,
    ERROR_CODES.NETWORK_ERROR,
    { originalError: lastError, attempts: maxRetries }
  );
}

/**
 * Format an App ID for display
 */
export function formatAppIdForDisplay(appId: string): string {
  return appId; // For now, return as-is. Could add styling later.
}

/**
 * Truncate a Stellar address for display
 */
export function truncateAddress(address: string, startChars: number = 8, endChars: number = 8): string {
  if (!address || address.length <= startChars + endChars) {
    return address;
  }
  
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Generate multiple unique App IDs at once
 */
export function generateMultipleAppIds(count: number): string[] {
  const ids: string[] = [];
  const generated = new Set<string>();
  
  while (ids.length < count) {
    const newId = generateAppId();
    if (!generated.has(newId)) {
      generated.add(newId);
      ids.push(newId);
    }
  }
  
  return ids;
}

/**
 * Check if running in browser environment
 */
export function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Check if running in Node.js environment
 */
export function isNode(): boolean {
  return typeof process !== 'undefined' && process.versions && !!process.versions.node;
}
