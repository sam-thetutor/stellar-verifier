/**
 * Utility functions for STELLA Verifier SDK
 */
/**
 * Generate a UUID-style App ID that fits within Stellar's 28-character memo limit
 * Format: XXXXXXXXXXXX-XXXX-XXXX (22 characters total)
 */
export declare function generateAppId(): string;
/**
 * Validate if an App ID is properly formatted and within Stellar memo limits
 */
export declare function validateAppId(appId: string): boolean;
/**
 * Validate if an app name is properly formatted
 */
export declare function validateAppName(appName: string): boolean;
/**
 * Validate if a Stellar address is properly formatted
 */
export declare function validateStellarAddress(address: string): boolean;
/**
 * Validate if a transaction hash is properly formatted
 */
export declare function validateTransactionHash(txHash: string): boolean;
/**
 * Convert stroops to XLM
 */
export declare function stroopsToXlm(stroops: string | number | bigint): string;
/**
 * Convert XLM to stroops
 */
export declare function xlmToStroops(xlm: string | number): string;
/**
 * Sleep for a given number of milliseconds
 */
export declare function sleep(ms: number): Promise<void>;
/**
 * Retry a function with exponential backoff
 */
export declare function retryWithBackoff<T>(fn: () => Promise<T>, maxRetries?: number, baseDelay?: number): Promise<T>;
/**
 * Format an App ID for display
 */
export declare function formatAppIdForDisplay(appId: string): string;
/**
 * Truncate a Stellar address for display
 */
export declare function truncateAddress(address: string, startChars?: number, endChars?: number): string;
/**
 * Generate multiple unique App IDs at once
 */
export declare function generateMultipleAppIds(count: number): string[];
/**
 * Check if running in browser environment
 */
export declare function isBrowser(): boolean;
/**
 * Check if running in Node.js environment
 */
export declare function isNode(): boolean;
//# sourceMappingURL=utils.d.ts.map