"use strict";
/**
 * Core STELLA Verifier SDK class
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.StellaVerifier = void 0;
const types_1 = require("./types");
const utils_1 = require("./utils");
class StellaVerifier {
    constructor(config) {
        // Set defaults
        this.config = {
            network: config.network,
            timeout: config.timeout || 30000,
            retryAttempts: config.retryAttempts || 3,
            debug: config.debug || false
        };
        // Get network configuration
        this.networkConfig = types_1.NETWORK_CONFIG[this.config.network];
        if (this.config.debug) {
            console.log('🔧 STELLA Verifier SDK initialized:', {
                network: this.config.network,
                verifierUrl: this.networkConfig.verifierUrl,
                contractAddress: this.networkConfig.contractAddress
            });
        }
    }
    // ===== App Management Methods =====
    /**
     * Register a new app with the STELLA Reward system
     */
    async registerApp(params) {
        try {
            // Validate inputs
            if (!(0, utils_1.validateAppName)(params.appName)) {
                throw new types_1.StellaVerifierError('Invalid app name. Must be 1-64 characters.', types_1.ERROR_CODES.INVALID_APP_NAME);
            }
            if (!(0, utils_1.validateStellarAddress)(params.developerAddress)) {
                throw new types_1.StellaVerifierError('Invalid Stellar address format.', types_1.ERROR_CODES.INVALID_ADDRESS);
            }
            // Generate UUID-style App ID
            const appId = (0, utils_1.generateAppId)();
            if (this.config.debug) {
                console.log('📝 Registering app:', {
                    appName: params.appName,
                    appId,
                    developer: (0, utils_1.truncateAddress)(params.developerAddress)
                });
            }
            // Call registration API
            const response = await (0, utils_1.retryWithBackoff)(async () => {
                const res = await this.makeRequest('/register', {
                    method: 'POST',
                    body: JSON.stringify({
                        appName: params.appName,
                        appId,
                        developerAddress: params.developerAddress
                    })
                });
                return res;
            }, this.config.retryAttempts);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Registration failed', result.errorCode || types_1.ERROR_CODES.CONTRACT_ERROR, result);
            }
            return {
                success: true,
                appId,
                appName: params.appName,
                developerAddress: params.developerAddress,
                transactionHash: result.transactionHash,
                message: `App "${params.appName}" registered successfully with ID: ${appId}`,
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            const err = error;
            throw new types_1.StellaVerifierError(`Registration failed: ${err.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Generate a new UUID-style App ID
     */
    generateAppId() {
        return (0, utils_1.generateAppId)();
    }
    // ===== Transaction Verification =====
    /**
     * Verify a transaction and earn rewards
     */
    async verifyTransaction(params) {
        try {
            // Validate inputs
            if (!(0, utils_1.validateTransactionHash)(params.transactionHash)) {
                throw new types_1.StellaVerifierError('Invalid transaction hash format. Must be 64 hexadecimal characters.', types_1.ERROR_CODES.INVALID_TRANSACTION_HASH);
            }
            if (!(0, utils_1.validateAppId)(params.appId)) {
                throw new types_1.StellaVerifierError('Invalid App ID format.', types_1.ERROR_CODES.INVALID_APP_ID);
            }
            if (this.config.debug) {
                console.log('🔍 Verifying transaction:', {
                    txHash: params.transactionHash,
                    appId: params.appId
                });
            }
            // Call verification API
            const response = await (0, utils_1.retryWithBackoff)(async () => {
                const res = await this.makeRequest('/verify', {
                    method: 'POST',
                    body: JSON.stringify({
                        transaction_hash: params.transactionHash,
                        app_id: params.appId
                    })
                });
                return res;
            }, this.config.retryAttempts);
            const result = await response.json();
            if (!result.valid) {
                return {
                    success: false,
                    transactionHash: params.transactionHash,
                    appId: params.appId,
                    message: result.error || 'Verification failed',
                    error: result.error,
                    errorCode: result.error_code,
                    timestamp: new Date().toISOString()
                };
            }
            return {
                success: true,
                transactionHash: params.transactionHash,
                appId: params.appId,
                rewardAmount: (0, utils_1.stroopsToXlm)(result.reward_amount || 0),
                rewardAmountStroops: result.reward_amount?.toString() || '0',
                message: `Transaction verified successfully! Earned ${(0, utils_1.stroopsToXlm)(result.reward_amount || 0)} XLM`,
                timestamp: new Date().toISOString()
            };
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            const err = error;
            throw new types_1.StellaVerifierError(`Verification failed: ${err.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    // ===== Statistics Methods =====
    /**
     * Get app balance
     */
    async getAppBalance(params) {
        try {
            if (!(0, utils_1.validateAppId)(params.appId)) {
                throw new types_1.StellaVerifierError('Invalid App ID format.', types_1.ERROR_CODES.INVALID_APP_ID);
            }
            const response = await this.makeRequest(`/app-balance/${params.appId}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get app balance', types_1.ERROR_CODES.APP_NOT_FOUND);
            }
            return (0, utils_1.stroopsToXlm)(result.balance || 0);
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            const err = error;
            throw new types_1.StellaVerifierError(`Failed to get app balance: ${err.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get app statistics
     */
    async getAppStats(params) {
        try {
            if (!(0, utils_1.validateAppId)(params.appId)) {
                throw new types_1.StellaVerifierError('Invalid App ID format.', types_1.ERROR_CODES.INVALID_APP_ID);
            }
            const response = await this.makeRequest(`/app-stats/${params.appId}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get app stats', types_1.ERROR_CODES.APP_NOT_FOUND);
            }
            return result;
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get app stats: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get developer statistics
     */
    async getDeveloperStats(params) {
        try {
            if (!(0, utils_1.validateStellarAddress)(params.address)) {
                throw new types_1.StellaVerifierError('Invalid Stellar address format.', types_1.ERROR_CODES.INVALID_ADDRESS);
            }
            const response = await this.makeRequest(`/leaderboard/developer/${params.address}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get developer stats', types_1.ERROR_CODES.UNKNOWN_ERROR);
            }
            return result;
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get developer stats: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get all apps created by a developer with names and IDs
     */
    async getAppsByDeveloper(params) {
        try {
            if (!(0, utils_1.validateStellarAddress)(params.address)) {
                throw new types_1.StellaVerifierError('Invalid Stellar address format.', types_1.ERROR_CODES.INVALID_ADDRESS);
            }
            const response = await this.makeRequest(`/developer-apps/${params.address}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get developer apps', types_1.ERROR_CODES.UNKNOWN_ERROR);
            }
            return result.apps || [];
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get developer apps: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get app info by App ID
     */
    async getAppInfo(params) {
        try {
            if (!(0, utils_1.validateAppId)(params.appId)) {
                throw new types_1.StellaVerifierError('Invalid App ID format.', types_1.ERROR_CODES.INVALID_APP_ID);
            }
            const response = await this.makeRequest(`/app-info/${params.appId}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get app info', types_1.ERROR_CODES.APP_NOT_FOUND);
            }
            return result;
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get app info: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get App ID by app name
     */
    async getAppIdByName(params) {
        try {
            if (!(0, utils_1.validateAppName)(params.appName)) {
                throw new types_1.StellaVerifierError('Invalid app name.', types_1.ERROR_CODES.INVALID_APP_NAME);
            }
            const response = await this.makeRequest(`/app-id-by-name/${encodeURIComponent(params.appName)}`);
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'App not found', types_1.ERROR_CODES.APP_NOT_FOUND);
            }
            return result.appId;
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get app ID: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    /**
     * Get global platform statistics
     */
    async getGlobalStats() {
        try {
            const response = await this.makeRequest('/leaderboard/stats');
            const result = await response.json();
            if (!response.ok) {
                throw new types_1.StellaVerifierError(result.error || 'Failed to get global stats', types_1.ERROR_CODES.UNKNOWN_ERROR);
            }
            return result;
        }
        catch (error) {
            if (error instanceof types_1.StellaVerifierError) {
                throw error;
            }
            throw new types_1.StellaVerifierError(`Failed to get global stats: ${error.message}`, types_1.ERROR_CODES.UNKNOWN_ERROR, error);
        }
    }
    // ===== Validation Methods =====
    /**
     * Validate App ID format
     */
    validateAppId(params) {
        return (0, utils_1.validateAppId)(params.appId);
    }
    /**
     * Validate app name format
     */
    validateAppName(params) {
        return (0, utils_1.validateAppName)(params.appName);
    }
    /**
     * Validate Stellar address format
     */
    validateStellarAddress(params) {
        return (0, utils_1.validateStellarAddress)(params.address);
    }
    /**
     * Validate transaction hash format
     */
    validateTransactionHash(params) {
        return (0, utils_1.validateTransactionHash)(params.transactionHash);
    }
    // ===== Configuration Methods =====
    /**
     * Get current network configuration
     */
    getNetworkConfig() {
        return { ...this.networkConfig };
    }
    /**
     * Get current SDK configuration
     */
    getConfig() {
        return { ...this.config };
    }
    // ===== Private Helper Methods =====
    async makeRequest(endpoint, options = {}) {
        const url = `${this.networkConfig.verifierUrl}${endpoint}`;
        const defaultHeaders = {
            'Content-Type': 'application/json',
            'User-Agent': 'stella-verifier-sdk/1.0.0'
        };
        const requestOptions = {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers
            },
            signal: AbortSignal.timeout(this.config.timeout)
        };
        if (this.config.debug) {
            console.log('🌐 Making request:', {
                url,
                method: requestOptions.method || 'GET',
                body: requestOptions.body ? JSON.parse(requestOptions.body) : undefined
            });
        }
        try {
            // Use appropriate fetch based on environment
            let response;
            if (typeof window !== 'undefined') {
                // Browser environment
                response = await window.fetch(url, requestOptions);
            }
            else {
                // Node.js environment - use dynamic import
                const { default: fetch } = await Promise.resolve().then(() => __importStar(require('node-fetch')));
                response = await fetch(url, {
                    method: requestOptions.method || 'GET',
                    headers: requestOptions.headers,
                    body: requestOptions.body
                });
            }
            if (this.config.debug) {
                console.log('📥 Response:', {
                    status: response.status,
                    statusText: response.statusText,
                    url: response.url
                });
            }
            return response;
        }
        catch (error) {
            if (error.name === 'AbortError') {
                throw new types_1.StellaVerifierError(`Request timeout after ${this.config.timeout}ms`, types_1.ERROR_CODES.TIMEOUT_ERROR);
            }
            throw new types_1.StellaVerifierError(`Network request failed: ${error.message}`, types_1.ERROR_CODES.NETWORK_ERROR, error);
        }
    }
}
exports.StellaVerifier = StellaVerifier;
//# sourceMappingURL=verifier.js.map