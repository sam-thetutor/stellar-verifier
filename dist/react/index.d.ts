/**
 * React hooks for STELLA Verifier SDK
 */
import { StellaVerifier } from '../verifier';
import { StellaVerifierConfig, RegisterAppParams, VerifyTransactionParams, GetAppBalanceParams, GetAppStatsParams, GetDeveloperStatsParams, GetAppsByDeveloperParams, AppRegistrationResult, VerificationResult, AppStats, DeveloperStats, AppInfo, GlobalStats, StellaVerifierError } from '../types';
interface UseStellaVerifierConfig extends StellaVerifierConfig {
    /** Auto-initialize the verifier on mount */
    autoInit?: boolean;
}
interface UseStellaVerifierReturn {
    registerApp: (params: Omit<RegisterAppParams, 'developerAddress'> & {
        developerAddress?: string;
    }) => Promise<AppRegistrationResult>;
    verifyTransaction: (params: VerifyTransactionParams) => Promise<VerificationResult>;
    generateAppId: () => string;
    getAppBalance: (params: GetAppBalanceParams) => Promise<string>;
    getAppStats: (params: GetAppStatsParams) => Promise<AppStats>;
    getDeveloperStats: (params: GetDeveloperStatsParams) => Promise<DeveloperStats>;
    getAppsByDeveloper: (params: GetAppsByDeveloperParams) => Promise<AppInfo[]>;
    getGlobalStats: () => Promise<GlobalStats>;
    validateAppId: (appId: string) => boolean;
    validateAppName: (appName: string) => boolean;
    validateStellarAddress: (address: string) => boolean;
    isLoading: boolean;
    error: StellaVerifierError | null;
    verifier: StellaVerifier | null;
}
/**
 * React hook for STELLA Verifier SDK
 */
export declare function useStellaVerifier(config: UseStellaVerifierConfig): UseStellaVerifierReturn;
/**
 * React hook for app registration with form state management
 */
export declare function useAppRegistration(config: StellaVerifierConfig): {
    appName: string;
    setAppName: import("react").Dispatch<import("react").SetStateAction<string>>;
    developerAddress: string;
    setDeveloperAddress: import("react").Dispatch<import("react").SetStateAction<string>>;
    previewAppId: string;
    registrationResult: AppRegistrationResult | null;
    handleRegister: () => Promise<AppRegistrationResult>;
    resetForm: () => void;
    refreshPreview: () => void;
    isValidAppName: boolean;
    isValidAddress: boolean;
    canRegister: boolean;
    isLoading: boolean;
    error: StellaVerifierError | null;
};
export {};
//# sourceMappingURL=index.d.ts.map