"use strict";
/**
 * TypeScript type definitions for STELLA Verifier SDK
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NETWORK_CONFIG = exports.ERROR_CODES = exports.StellaVerifierError = void 0;
// ===== Error Types =====
class StellaVerifierError extends Error {
    constructor(message, code, details) {
        super(message);
        this.name = 'StellaVerifierError';
        this.code = code;
        this.details = details;
    }
}
exports.StellaVerifierError = StellaVerifierError;
exports.ERROR_CODES = {
    INVALID_NETWORK: 'INVALID_NETWORK',
    INVALID_APP_ID: 'INVALID_APP_ID',
    INVALID_APP_NAME: 'INVALID_APP_NAME',
    INVALID_ADDRESS: 'INVALID_ADDRESS',
    INVALID_TRANSACTION_HASH: 'INVALID_TRANSACTION_HASH',
    APP_NOT_FOUND: 'APP_NOT_FOUND',
    APP_ALREADY_REGISTERED: 'APP_ALREADY_REGISTERED',
    MEMO_MISMATCH: 'MEMO_MISMATCH',
    ALREADY_VERIFIED: 'ALREADY_VERIFIED',
    NETWORK_ERROR: 'NETWORK_ERROR',
    CONTRACT_ERROR: 'CONTRACT_ERROR',
    TIMEOUT_ERROR: 'TIMEOUT_ERROR',
    UNKNOWN_ERROR: 'UNKNOWN_ERROR'
};
exports.NETWORK_CONFIG = {
    testnet: {
        verifierUrl: 'http://localhost:3001/api',
        leaderboardUrl: 'http://localhost:3001/api/leaderboard',
        contractAddress: 'CAGX6UVGBGOJ7HVJMEHMXOPMMYURRH3MXTUJ3ZUM65CXTT5IESXBGRBU',
        horizonUrl: 'https://horizon-testnet.stellar.org',
        networkPassphrase: 'Test SDF Network ; September 2015'
    },
    mainnet: {
        verifierUrl: 'https://stella-verifier.com/api',
        leaderboardUrl: 'https://stella-verifier.com/api/leaderboard',
        contractAddress: 'MAINNET_CONTRACT_ADDRESS_HERE',
        horizonUrl: 'https://horizon.stellar.org',
        networkPassphrase: 'Public Global Stellar Network ; September 2015'
    }
};
//# sourceMappingURL=types.js.map