/**
 * Core STELLA Verifier SDK class
 */
import { StellaVerifierConfig, RegisterAppParams, VerifyTransactionParams, GetAppBalanceParams, GetAppStatsParams, GetDeveloperStatsParams, GetAppsByDeveloperParams, GetAppInfoParams, GetAppIdByNameParams, ValidateAppIdParams, ValidateAppNameParams, ValidateStellarAddressParams, ValidateTransactionHashParams, AppRegistrationResult, VerificationResult, AppStats, DeveloperStats, AppInfo, GlobalStats, NetworkConfig } from './types';
export declare class StellaVerifier {
    private config;
    private networkConfig;
    constructor(config: StellaVerifierConfig);
    /**
     * Register a new app with the STELLA Reward system
     */
    registerApp(params: RegisterAppParams): Promise<AppRegistrationResult>;
    /**
     * Generate a new UUID-style App ID
     */
    generateAppId(): string;
    /**
     * Verify a transaction and earn rewards
     */
    verifyTransaction(params: VerifyTransactionParams): Promise<VerificationResult>;
    /**
     * Get app balance
     */
    getAppBalance(params: GetAppBalanceParams): Promise<string>;
    /**
     * Get app statistics
     */
    getAppStats(params: GetAppStatsParams): Promise<AppStats>;
    /**
     * Get developer statistics
     */
    getDeveloperStats(params: GetDeveloperStatsParams): Promise<DeveloperStats>;
    /**
     * Get all apps created by a developer with names and IDs
     */
    getAppsByDeveloper(params: GetAppsByDeveloperParams): Promise<AppInfo[]>;
    /**
     * Get app info by App ID
     */
    getAppInfo(params: GetAppInfoParams): Promise<AppInfo>;
    /**
     * Get App ID by app name
     */
    getAppIdByName(params: GetAppIdByNameParams): Promise<string>;
    /**
     * Get global platform statistics
     */
    getGlobalStats(): Promise<GlobalStats>;
    /**
     * Validate App ID format
     */
    validateAppId(params: ValidateAppIdParams): boolean;
    /**
     * Validate app name format
     */
    validateAppName(params: ValidateAppNameParams): boolean;
    /**
     * Validate Stellar address format
     */
    validateStellarAddress(params: ValidateStellarAddressParams): boolean;
    /**
     * Validate transaction hash format
     */
    validateTransactionHash(params: ValidateTransactionHashParams): boolean;
    /**
     * Get current network configuration
     */
    getNetworkConfig(): NetworkConfig;
    /**
     * Get current SDK configuration
     */
    getConfig(): Required<StellaVerifierConfig>;
    private makeRequest;
}
//# sourceMappingURL=verifier.d.ts.map