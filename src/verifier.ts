/**
 * Core STELLA Verifier SDK class
 */

import {
  StellaVerifierConfig,
  RegisterAppParams,
  VerifyTransactionParams,
  GetAppBalanceParams,
  GetAppStatsParams,
  GetDeveloperStatsParams,
  GetAppsByDeveloperParams,
  GetAppInfoParams,
  GetAppIdByNameParams,
  ValidateAppIdParams,
  ValidateAppNameParams,
  ValidateStellarAddressParams,
  ValidateTransactionHashParams,
  AppRegistrationResult,
  VerificationResult,
  AppStats,
  DeveloperStats,
  AppInfo,
  GlobalStats,
  StellaVerifierError,
  ERROR_CODES,
  NETWORK_CONFIG,
  NetworkConfig
} from './types';

import {
  generateAppId,
  validateAppId,
  validateAppName,
  validateStellarAddress,
  validateTransactionHash,
  stroopsToXlm,
  retryWithBackoff,
  truncateAddress
} from './utils';

export class StellaVerifier {
  private config: Required<StellaVerifierConfig>;
  private networkConfig: NetworkConfig;

  constructor(config: StellaVerifierConfig) {
    // Set defaults
    this.config = {
      network: config.network,
      timeout: config.timeout || 30000,
      retryAttempts: config.retryAttempts || 3,
      debug: config.debug || false
    };

    // Get network configuration
    this.networkConfig = NETWORK_CONFIG[this.config.network];
    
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
  async registerApp(params: RegisterAppParams): Promise<AppRegistrationResult> {
    try {
      // Validate inputs
      if (!validateAppName(params.appName)) {
        throw new StellaVerifierError(
          'Invalid app name. Must be 1-64 characters.',
          ERROR_CODES.INVALID_APP_NAME
        );
      }

      if (!validateStellarAddress(params.developerAddress)) {
        throw new StellaVerifierError(
          'Invalid Stellar address format.',
          ERROR_CODES.INVALID_ADDRESS
        );
      }

      // Generate UUID-style App ID
      const appId = generateAppId();

      if (this.config.debug) {
        console.log('📝 Registering app:', {
          appName: params.appName,
          appId,
          developer: truncateAddress(params.developerAddress)
        });
      }

      // Call registration API
      const response = await retryWithBackoff(async () => {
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
        throw new StellaVerifierError(
          result.error || 'Registration failed',
          result.errorCode || ERROR_CODES.CONTRACT_ERROR,
          result
        );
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

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }

      const err = error as Error;
      throw new StellaVerifierError(
        `Registration failed: ${err.message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Generate a new UUID-style App ID
   */
  generateAppId(): string {
    return generateAppId();
  }

  // ===== Transaction Verification =====

  /**
   * Verify a transaction and earn rewards
   */
  async verifyTransaction(params: VerifyTransactionParams): Promise<VerificationResult> {
    try {
      // Validate inputs
      if (!validateTransactionHash(params.transactionHash)) {
        throw new StellaVerifierError(
          'Invalid transaction hash format. Must be 64 hexadecimal characters.',
          ERROR_CODES.INVALID_TRANSACTION_HASH
        );
      }

      if (!validateAppId(params.appId)) {
        throw new StellaVerifierError(
          'Invalid App ID format.',
          ERROR_CODES.INVALID_APP_ID
        );
      }

      if (this.config.debug) {
        console.log('🔍 Verifying transaction:', {
          txHash: params.transactionHash,
          appId: params.appId
        });
      }

      // Call verification API
      const response = await retryWithBackoff(async () => {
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
        rewardAmount: stroopsToXlm(result.reward_amount || 0),
        rewardAmountStroops: result.reward_amount?.toString() || '0',
        message: `Transaction verified successfully! Earned ${stroopsToXlm(result.reward_amount || 0)} XLM`,
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }

      const err = error as Error;
      throw new StellaVerifierError(
        `Verification failed: ${err.message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  // ===== Statistics Methods =====

  /**
   * Get app balance
   */
  async getAppBalance(params: GetAppBalanceParams): Promise<string> {
    try {
      if (!validateAppId(params.appId)) {
        throw new StellaVerifierError(
          'Invalid App ID format.',
          ERROR_CODES.INVALID_APP_ID
        );
      }

      const response = await this.makeRequest(`/app-balance/${params.appId}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get app balance',
          ERROR_CODES.APP_NOT_FOUND
        );
      }

      return stroopsToXlm(result.balance || 0);

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      const err = error as Error;
      throw new StellaVerifierError(
        `Failed to get app balance: ${err.message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get app statistics
   */
  async getAppStats(params: GetAppStatsParams): Promise<AppStats> {
    try {
      if (!validateAppId(params.appId)) {
        throw new StellaVerifierError(
          'Invalid App ID format.',
          ERROR_CODES.INVALID_APP_ID
        );
      }

      const response = await this.makeRequest(`/app-stats/${params.appId}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get app stats',
          ERROR_CODES.APP_NOT_FOUND
        );
      }

      return result;

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get app stats: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get developer statistics
   */
  async getDeveloperStats(params: GetDeveloperStatsParams): Promise<DeveloperStats> {
    try {
      if (!validateStellarAddress(params.address)) {
        throw new StellaVerifierError(
          'Invalid Stellar address format.',
          ERROR_CODES.INVALID_ADDRESS
        );
      }

      const response = await this.makeRequest(`/leaderboard/developer/${params.address}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get developer stats',
          ERROR_CODES.UNKNOWN_ERROR
        );
      }

      return result;

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get developer stats: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get all apps created by a developer with names and IDs
   */
  async getAppsByDeveloper(params: GetAppsByDeveloperParams): Promise<AppInfo[]> {
    try {
      if (!validateStellarAddress(params.address)) {
        throw new StellaVerifierError(
          'Invalid Stellar address format.',
          ERROR_CODES.INVALID_ADDRESS
        );
      }

      const response = await this.makeRequest(`/developer-apps/${params.address}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get developer apps',
          ERROR_CODES.UNKNOWN_ERROR
        );
      }

      return result.apps || [];

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get developer apps: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get app info by App ID
   */
  async getAppInfo(params: GetAppInfoParams): Promise<AppInfo> {
    try {
      if (!validateAppId(params.appId)) {
        throw new StellaVerifierError(
          'Invalid App ID format.',
          ERROR_CODES.INVALID_APP_ID
        );
      }

      const response = await this.makeRequest(`/app-info/${params.appId}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get app info',
          ERROR_CODES.APP_NOT_FOUND
        );
      }

      return result;

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get app info: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get App ID by app name
   */
  async getAppIdByName(params: GetAppIdByNameParams): Promise<string> {
    try {
      if (!validateAppName(params.appName)) {
        throw new StellaVerifierError(
          'Invalid app name.',
          ERROR_CODES.INVALID_APP_NAME
        );
      }

      const response = await this.makeRequest(`/app-id-by-name/${encodeURIComponent(params.appName)}`);
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'App not found',
          ERROR_CODES.APP_NOT_FOUND
        );
      }

      return result.appId;

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get app ID: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  /**
   * Get global platform statistics
   */
  async getGlobalStats(): Promise<GlobalStats> {
    try {
      const response = await this.makeRequest('/leaderboard/stats');
      const result = await response.json();

      if (!response.ok) {
        throw new StellaVerifierError(
          result.error || 'Failed to get global stats',
          ERROR_CODES.UNKNOWN_ERROR
        );
      }

      return result;

    } catch (error) {
      if (error instanceof StellaVerifierError) {
        throw error;
      }
      throw new StellaVerifierError(
        `Failed to get global stats: ${(error as Error).message}`,
        ERROR_CODES.UNKNOWN_ERROR,
        error
      );
    }
  }

  // ===== Validation Methods =====

  /**
   * Validate App ID format
   */
  validateAppId(params: ValidateAppIdParams): boolean {
    return validateAppId(params.appId);
  }

  /**
   * Validate app name format
   */
  validateAppName(params: ValidateAppNameParams): boolean {
    return validateAppName(params.appName);
  }

  /**
   * Validate Stellar address format
   */
  validateStellarAddress(params: ValidateStellarAddressParams): boolean {
    return validateStellarAddress(params.address);
  }

  /**
   * Validate transaction hash format
   */
  validateTransactionHash(params: ValidateTransactionHashParams): boolean {
    return validateTransactionHash(params.transactionHash);
  }

  // ===== Configuration Methods =====

  /**
   * Get current network configuration
   */
  getNetworkConfig(): NetworkConfig {
    return { ...this.networkConfig };
  }

  /**
   * Get current SDK configuration
   */
  getConfig(): Required<StellaVerifierConfig> {
    return { ...this.config };
  }

  // ===== Private Helper Methods =====

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const url = `${this.networkConfig.verifierUrl}${endpoint}`;
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'User-Agent': 'stella-verifier-sdk/1.0.0'
    };

    const requestOptions: RequestInit = {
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
        body: requestOptions.body ? JSON.parse(requestOptions.body as string) : undefined
      });
    }

    try {
      // Use appropriate fetch based on environment
      let response: any;
      
      if (typeof window !== 'undefined') {
        // Browser environment
        response = await window.fetch(url, requestOptions);
      } else {
        // Node.js environment - use dynamic import
        const { default: fetch } = await import('node-fetch');
        response = await fetch(url, {
          method: requestOptions.method || 'GET',
          headers: requestOptions.headers as any,
          body: requestOptions.body as string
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

    } catch (error: any) {
      if (error.name === 'AbortError') {
        throw new StellaVerifierError(
          `Request timeout after ${this.config.timeout}ms`,
          ERROR_CODES.TIMEOUT_ERROR
        );
      }

      throw new StellaVerifierError(
        `Network request failed: ${error.message}`,
        ERROR_CODES.NETWORK_ERROR,
        error
      );
    }
  }
}
