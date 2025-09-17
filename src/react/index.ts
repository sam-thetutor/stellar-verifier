/**
 * React hooks for STELLA Verifier SDK
 */

import { useState, useCallback, useEffect } from 'react';
import { StellaVerifier } from '../verifier';
import {
  StellaVerifierConfig,
  RegisterAppParams,
  VerifyTransactionParams,
  GetAppBalanceParams,
  GetAppStatsParams,
  GetDeveloperStatsParams,
  GetAppsByDeveloperParams,
  AppRegistrationResult,
  VerificationResult,
  AppStats,
  DeveloperStats,
  AppInfo,
  GlobalStats,
  StellaVerifierError
} from '../types';

interface UseStellaVerifierConfig extends StellaVerifierConfig {
  /** Auto-initialize the verifier on mount */
  autoInit?: boolean;
}

interface UseStellaVerifierReturn {
  // Core methods
  registerApp: (params: Omit<RegisterAppParams, 'developerAddress'> & { developerAddress?: string }) => Promise<AppRegistrationResult>;
  verifyTransaction: (params: VerifyTransactionParams) => Promise<VerificationResult>;
  generateAppId: () => string;
  
  // Statistics methods
  getAppBalance: (params: GetAppBalanceParams) => Promise<string>;
  getAppStats: (params: GetAppStatsParams) => Promise<AppStats>;
  getDeveloperStats: (params: GetDeveloperStatsParams) => Promise<DeveloperStats>;
  getAppsByDeveloper: (params: GetAppsByDeveloperParams) => Promise<AppInfo[]>;
  getGlobalStats: () => Promise<GlobalStats>;
  
  // Validation methods
  validateAppId: (appId: string) => boolean;
  validateAppName: (appName: string) => boolean;
  validateStellarAddress: (address: string) => boolean;
  
  // State
  isLoading: boolean;
  error: StellaVerifierError | null;
  verifier: StellaVerifier | null;
}

/**
 * React hook for STELLA Verifier SDK
 */
export function useStellaVerifier(config: UseStellaVerifierConfig): UseStellaVerifierReturn {
  const [verifier, setVerifier] = useState<StellaVerifier | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<StellaVerifierError | null>(null);

  // Initialize verifier
  useEffect(() => {
    if (config.autoInit !== false) {
      try {
        const stellaVerifier = new StellaVerifier(config);
        setVerifier(stellaVerifier);
      } catch (err) {
        setError(err as StellaVerifierError);
      }
    }
  }, [config.network, config.autoInit]);

  // Helper to wrap async operations
  const wrapAsyncOperation = useCallback(
    async <T>(operation: () => Promise<T>): Promise<T> => {
      if (!verifier) {
        throw new StellaVerifierError('Verifier not initialized', 'NOT_INITIALIZED');
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await operation();
        return result;
      } catch (err) {
        const error = err as StellaVerifierError;
        setError(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [verifier]
  );

  // Register app
  const registerApp = useCallback(
    async (params: Omit<RegisterAppParams, 'developerAddress'> & { developerAddress?: string }) => {
      if (!params.developerAddress) {
        throw new StellaVerifierError(
          'Developer address is required for app registration',
          'MISSING_ADDRESS'
        );
      }

      return wrapAsyncOperation(() =>
        verifier!.registerApp({
          appName: params.appName,
          developerAddress: params.developerAddress!
        })
      );
    },
    [verifier, wrapAsyncOperation]
  );

  // Verify transaction
  const verifyTransaction = useCallback(
    (params: VerifyTransactionParams) => 
      wrapAsyncOperation(() => verifier!.verifyTransaction(params)),
    [verifier, wrapAsyncOperation]
  );

  // Generate App ID
  const generateAppId = useCallback(() => {
    if (!verifier) {
      throw new StellaVerifierError('Verifier not initialized', 'NOT_INITIALIZED');
    }
    return verifier.generateAppId();
  }, [verifier]);

  // Statistics methods
  const getAppBalance = useCallback(
    (params: GetAppBalanceParams) => 
      wrapAsyncOperation(() => verifier!.getAppBalance(params)),
    [verifier, wrapAsyncOperation]
  );

  const getAppStats = useCallback(
    (params: GetAppStatsParams) => 
      wrapAsyncOperation(() => verifier!.getAppStats(params)),
    [verifier, wrapAsyncOperation]
  );

  const getDeveloperStats = useCallback(
    (params: GetDeveloperStatsParams) => 
      wrapAsyncOperation(() => verifier!.getDeveloperStats(params)),
    [verifier, wrapAsyncOperation]
  );

  const getAppsByDeveloper = useCallback(
    (params: GetAppsByDeveloperParams) => 
      wrapAsyncOperation(() => verifier!.getAppsByDeveloper(params)),
    [verifier, wrapAsyncOperation]
  );

  const getGlobalStats = useCallback(
    () => wrapAsyncOperation(() => verifier!.getGlobalStats()),
    [verifier, wrapAsyncOperation]
  );

  // Validation methods
  const validateAppId = useCallback(
    (appId: string) => verifier?.validateAppId({ appId }) || false,
    [verifier]
  );

  const validateAppName = useCallback(
    (appName: string) => verifier?.validateAppName({ appName }) || false,
    [verifier]
  );

  const validateStellarAddress = useCallback(
    (address: string) => verifier?.validateStellarAddress({ address }) || false,
    [verifier]
  );

  return {
    // Methods
    registerApp,
    verifyTransaction,
    generateAppId,
    getAppBalance,
    getAppStats,
    getDeveloperStats,
    getAppsByDeveloper,
    getGlobalStats,
    
    // Validation
    validateAppId,
    validateAppName,
    validateStellarAddress,
    
    // State
    isLoading,
    error,
    verifier
  };
}

/**
 * React hook for app registration with form state management
 */
export function useAppRegistration(config: StellaVerifierConfig) {
  const { registerApp, generateAppId, validateAppName, validateStellarAddress, isLoading, error } = useStellaVerifier(config);
  
  const [appName, setAppName] = useState('');
  const [developerAddress, setDeveloperAddress] = useState('');
  const [previewAppId, setPreviewAppId] = useState('');
  const [registrationResult, setRegistrationResult] = useState<AppRegistrationResult | null>(null);

  // Generate preview App ID when component mounts
  useEffect(() => {
    setPreviewAppId(generateAppId());
  }, [generateAppId]);

  const handleRegister = useCallback(async () => {
    if (!validateAppName(appName)) {
      throw new StellaVerifierError('Invalid app name', 'INVALID_APP_NAME');
    }

    if (!validateStellarAddress(developerAddress)) {
      throw new StellaVerifierError('Invalid developer address', 'INVALID_ADDRESS');
    }

    const result = await registerApp({
      appName,
      developerAddress
    });

    setRegistrationResult(result);
    return result;
  }, [appName, developerAddress, registerApp, validateAppName, validateStellarAddress]);

  const resetForm = useCallback(() => {
    setAppName('');
    setDeveloperAddress('');
    setRegistrationResult(null);
    setPreviewAppId(generateAppId());
  }, [generateAppId]);

  return {
    // Form state
    appName,
    setAppName,
    developerAddress,
    setDeveloperAddress,
    previewAppId,
    registrationResult,
    
    // Actions
    handleRegister,
    resetForm,
    refreshPreview: () => setPreviewAppId(generateAppId()),
    
    // Validation
    isValidAppName: validateAppName(appName),
    isValidAddress: validateStellarAddress(developerAddress),
    canRegister: validateAppName(appName) && validateStellarAddress(developerAddress),
    
    // State
    isLoading,
    error
  };
}
