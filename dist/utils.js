"use strict";
/**
 * Utility functions for STELLA Verifier SDK
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAppId = generateAppId;
exports.validateAppId = validateAppId;
exports.validateAppName = validateAppName;
exports.validateStellarAddress = validateStellarAddress;
exports.validateTransactionHash = validateTransactionHash;
exports.stroopsToXlm = stroopsToXlm;
exports.xlmToStroops = xlmToStroops;
exports.sleep = sleep;
exports.retryWithBackoff = retryWithBackoff;
exports.formatAppIdForDisplay = formatAppIdForDisplay;
exports.truncateAddress = truncateAddress;
exports.generateMultipleAppIds = generateMultipleAppIds;
exports.isBrowser = isBrowser;
exports.isNode = isNode;
const uuid_1 = require("uuid");
const types_1 = require("./types");
/**
 * Generate a UUID-style App ID that fits within Stellar's 28-character memo limit
 * Format: XXXXXXXXXXXX-XXXX-XXXX (22 characters total)
 */
function generateAppId() {
    const fullUuid = (0, uuid_1.v4)().toUpperCase().replace(/-/g, ''); // Remove hyphens: 32 chars
    // Take first 20 characters and format as: 12-4-4
    const segment1 = fullUuid.substring(0, 12); // 12 characters
    const segment2 = fullUuid.substring(12, 16); // 4 characters  
    const segment3 = fullUuid.substring(16, 20); // 4 characters
    return `${segment1}-${segment2}-${segment3}`; // Total: 22 characters
}
/**
 * Validate if an App ID is properly formatted and within Stellar memo limits
 */
function validateAppId(appId) {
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
function validateAppName(appName) {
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
function validateStellarAddress(address) {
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
function validateTransactionHash(txHash) {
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
function stroopsToXlm(stroops) {
    const stroopsNum = typeof stroops === 'bigint' ? Number(stroops) : Number(stroops);
    return (stroopsNum / 10000000).toFixed(7);
}
/**
 * Convert XLM to stroops
 */
function xlmToStroops(xlm) {
    const xlmNum = Number(xlm);
    return (xlmNum * 10000000).toString();
}
/**
 * Sleep for a given number of milliseconds
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
/**
 * Retry a function with exponential backoff
 */
async function retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
    let lastError = null;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            if (attempt === maxRetries - 1) {
                break; // Don't wait on the last attempt
            }
            // Exponential backoff: 1s, 2s, 4s, etc.
            const delay = baseDelay * Math.pow(2, attempt);
            await sleep(delay);
        }
    }
    throw new types_1.StellaVerifierError(`Operation failed after ${maxRetries} attempts: ${lastError?.message || 'Unknown error'}`, types_1.ERROR_CODES.NETWORK_ERROR, { originalError: lastError, attempts: maxRetries });
}
/**
 * Format an App ID for display
 */
function formatAppIdForDisplay(appId) {
    return appId; // For now, return as-is. Could add styling later.
}
/**
 * Truncate a Stellar address for display
 */
function truncateAddress(address, startChars = 8, endChars = 8) {
    if (!address || address.length <= startChars + endChars) {
        return address;
    }
    return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}
/**
 * Generate multiple unique App IDs at once
 */
function generateMultipleAppIds(count) {
    const ids = [];
    const generated = new Set();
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
function isBrowser() {
    return typeof window !== 'undefined';
}
/**
 * Check if running in Node.js environment
 */
function isNode() {
    return typeof process !== 'undefined' && process.versions && !!process.versions.node;
}
//# sourceMappingURL=utils.js.map