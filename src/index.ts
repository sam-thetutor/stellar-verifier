/**
 * STELLA Verifier SDK - Main Export File
 * 
 * Official SDK for STELLA Reward transaction verification and app management
 */

// Export main class
export { StellaVerifier } from './verifier';

// Export all types
export * from './types';

// Export utility functions
export {
  generateAppId,
  validateAppId,
  validateAppName,
  validateStellarAddress,
  validateTransactionHash,
  stroopsToXlm,
  xlmToStroops,
  truncateAddress,
  generateMultipleAppIds,
  formatAppIdForDisplay
} from './utils';

// Export error class for custom error handling
export { StellaVerifierError, ERROR_CODES } from './types';
