"use strict";
/**
 * React hooks for STELLA Verifier SDK
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.useStellaVerifier = useStellaVerifier;
exports.useAppRegistration = useAppRegistration;
const react_1 = require("react");
const verifier_1 = require("../verifier");
const types_1 = require("../types");
/**
 * React hook for STELLA Verifier SDK
 */
function useStellaVerifier(config) {
    const [verifier, setVerifier] = (0, react_1.useState)(null);
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    // Initialize verifier
    (0, react_1.useEffect)(() => {
        if (config.autoInit !== false) {
            try {
                const stellaVerifier = new verifier_1.StellaVerifier(config);
                setVerifier(stellaVerifier);
            }
            catch (err) {
                setError(err);
            }
        }
    }, [config.network, config.autoInit]);
    // Helper to wrap async operations
    const wrapAsyncOperation = (0, react_1.useCallback)(async (operation) => {
        if (!verifier) {
            throw new types_1.StellaVerifierError('Verifier not initialized', 'NOT_INITIALIZED');
        }
        setIsLoading(true);
        setError(null);
        try {
            const result = await operation();
            return result;
        }
        catch (err) {
            const error = err;
            setError(error);
            throw error;
        }
        finally {
            setIsLoading(false);
        }
    }, [verifier]);
    // Register app
    const registerApp = (0, react_1.useCallback)(async (params) => {
        if (!params.developerAddress) {
            throw new types_1.StellaVerifierError('Developer address is required for app registration', 'MISSING_ADDRESS');
        }
        return wrapAsyncOperation(() => verifier.registerApp({
            appName: params.appName,
            developerAddress: params.developerAddress
        }));
    }, [verifier, wrapAsyncOperation]);
    // Verify transaction
    const verifyTransaction = (0, react_1.useCallback)((params) => wrapAsyncOperation(() => verifier.verifyTransaction(params)), [verifier, wrapAsyncOperation]);
    // Generate App ID
    const generateAppId = (0, react_1.useCallback)(() => {
        if (!verifier) {
            throw new types_1.StellaVerifierError('Verifier not initialized', 'NOT_INITIALIZED');
        }
        return verifier.generateAppId();
    }, [verifier]);
    // Statistics methods
    const getAppBalance = (0, react_1.useCallback)((params) => wrapAsyncOperation(() => verifier.getAppBalance(params)), [verifier, wrapAsyncOperation]);
    const getAppStats = (0, react_1.useCallback)((params) => wrapAsyncOperation(() => verifier.getAppStats(params)), [verifier, wrapAsyncOperation]);
    const getDeveloperStats = (0, react_1.useCallback)((params) => wrapAsyncOperation(() => verifier.getDeveloperStats(params)), [verifier, wrapAsyncOperation]);
    const getAppsByDeveloper = (0, react_1.useCallback)((params) => wrapAsyncOperation(() => verifier.getAppsByDeveloper(params)), [verifier, wrapAsyncOperation]);
    const getGlobalStats = (0, react_1.useCallback)(() => wrapAsyncOperation(() => verifier.getGlobalStats()), [verifier, wrapAsyncOperation]);
    // Validation methods
    const validateAppId = (0, react_1.useCallback)((appId) => verifier?.validateAppId({ appId }) || false, [verifier]);
    const validateAppName = (0, react_1.useCallback)((appName) => verifier?.validateAppName({ appName }) || false, [verifier]);
    const validateStellarAddress = (0, react_1.useCallback)((address) => verifier?.validateStellarAddress({ address }) || false, [verifier]);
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
function useAppRegistration(config) {
    const { registerApp, generateAppId, validateAppName, validateStellarAddress, isLoading, error } = useStellaVerifier(config);
    const [appName, setAppName] = (0, react_1.useState)('');
    const [developerAddress, setDeveloperAddress] = (0, react_1.useState)('');
    const [previewAppId, setPreviewAppId] = (0, react_1.useState)('');
    const [registrationResult, setRegistrationResult] = (0, react_1.useState)(null);
    // Generate preview App ID when component mounts
    (0, react_1.useEffect)(() => {
        setPreviewAppId(generateAppId());
    }, [generateAppId]);
    const handleRegister = (0, react_1.useCallback)(async () => {
        if (!validateAppName(appName)) {
            throw new types_1.StellaVerifierError('Invalid app name', 'INVALID_APP_NAME');
        }
        if (!validateStellarAddress(developerAddress)) {
            throw new types_1.StellaVerifierError('Invalid developer address', 'INVALID_ADDRESS');
        }
        const result = await registerApp({
            appName,
            developerAddress
        });
        setRegistrationResult(result);
        return result;
    }, [appName, developerAddress, registerApp, validateAppName, validateStellarAddress]);
    const resetForm = (0, react_1.useCallback)(() => {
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
//# sourceMappingURL=index.js.map