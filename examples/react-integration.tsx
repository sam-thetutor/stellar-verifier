/**
 * React integration example for STELLA Verifier SDK
 * 
 * This example shows how to:
 * 1. Use React hooks for app registration
 * 2. Integrate with wallet providers
 * 3. Handle form state and validation
 * 4. Display statistics and results
 */

import React, { useState, useEffect } from 'react';
import { useStellaVerifier, useAppRegistration } from 'stella-verifier-sdk/react';

// Example: App Registration Component
export function AppRegistrationForm() {
  const {
    appName,
    setAppName,
    developerAddress,
    setDeveloperAddress,
    previewAppId,
    registrationResult,
    handleRegister,
    resetForm,
    refreshPreview,
    isValidAppName,
    isValidAddress,
    canRegister,
    isLoading,
    error
  } = useAppRegistration({ network: 'testnet' });

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Register Your App</h2>
      
      {/* App Name Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          App Name
        </label>
        <input
          type="text"
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          placeholder="My Awesome DApp"
          className={`w-full px-3 py-2 border rounded-md ${
            appName && !isValidAppName ? 'border-red-500' : 'border-gray-300'
          }`}
          maxLength={64}
        />
        <p className="text-xs text-gray-500 mt-1">
          {appName.length}/64 characters
        </p>
      </div>

      {/* Developer Address Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Developer Address
        </label>
        <input
          type="text"
          value={developerAddress}
          onChange={(e) => setDeveloperAddress(e.target.value)}
          placeholder="GAFTF57BRPZR23B23CMZVLOGGIJM5ND2DD7QU7P6QAHPFSGNNYIL5G2V"
          className={`w-full px-3 py-2 border rounded-md font-mono text-sm ${
            developerAddress && !isValidAddress ? 'border-red-500' : 'border-gray-300'
          }`}
        />
      </div>

      {/* Preview App ID */}
      <div className="mb-4 p-3 bg-gray-50 rounded-md">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Preview App ID:</span>
          <button
            onClick={refreshPreview}
            className="text-xs text-blue-600 hover:text-blue-700"
          >
            🔄 Refresh
          </button>
        </div>
        <code className="text-sm text-gray-800">{previewAppId}</code>
        <p className="text-xs text-gray-500 mt-1">
          {previewAppId.length}/28 characters (UUID-based)
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-700">{error.message}</p>
          {error.code && (
            <p className="text-xs text-red-500 mt-1">Code: {error.code}</p>
          )}
        </div>
      )}

      {/* Registration Result */}
      {registrationResult && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <h3 className="text-sm font-medium text-green-800 mb-2">
            ✅ Registration Successful!
          </h3>
          <div className="text-sm text-green-700">
            <p><strong>App Name:</strong> {registrationResult.appName}</p>
            <p><strong>App ID:</strong> <code>{registrationResult.appId}</code></p>
            {registrationResult.transactionHash && (
              <p><strong>Transaction:</strong> <code>{registrationResult.transactionHash.slice(0, 16)}...</code></p>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleRegister}
          disabled={!canRegister || isLoading}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Registering...' : 'Register App'}
        </button>
        
        {registrationResult && (
          <button
            onClick={resetForm}
            className="bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

// Example: Transaction Verification Component
export function TransactionVerifier() {
  const { verifyTransaction, isLoading, error } = useStellaVerifier({ network: 'testnet' });
  
  const [txHash, setTxHash] = useState('');
  const [appId, setAppId] = useState('');
  const [result, setResult] = useState(null);

  const handleVerify = async () => {
    try {
      const verification = await verifyTransaction({
        transactionHash: txHash,
        appId: appId
      });
      setResult(verification);
    } catch (err) {
      console.error('Verification failed:', err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Verify Transaction</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Transaction Hash
        </label>
        <input
          type="text"
          value={txHash}
          onChange={(e) => setTxHash(e.target.value)}
          placeholder="cf1bee75d4ac0a216cdd4fa826831424a6d86b345698cfee0a5e9979eb7b946a"
          className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          App ID
        </label>
        <input
          type="text"
          value={appId}
          onChange={(e) => setAppId(e.target.value)}
          placeholder="B43A94D3B612-418E-9DF5"
          className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
        />
      </div>

      <button
        onClick={handleVerify}
        disabled={!txHash || !appId || isLoading}
        className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
      >
        {isLoading ? 'Verifying...' : 'Verify Transaction'}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-700">{error.message}</p>
        </div>
      )}

      {result && (
        <div className={`mt-4 p-3 border rounded-md ${
          result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
        }`}>
          <p className={`text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
            {result.message}
          </p>
          {result.success && result.rewardAmount && (
            <p className="text-sm text-green-600 mt-1">
              💰 Reward: {result.rewardAmount} XLM
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// Example: Developer Dashboard Component
export function DeveloperDashboard({ developerAddress }: { developerAddress: string }) {
  const { getDeveloperStats, getAppsByDeveloper, getGlobalStats } = useStellaVerifier({ network: 'testnet' });
  
  const [developerStats, setDeveloperStats] = useState(null);
  const [apps, setApps] = useState([]);
  const [globalStats, setGlobalStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [devStats, devApps, global] = await Promise.all([
          getDeveloperStats({ address: developerAddress }),
          getAppsByDeveloper({ address: developerAddress }),
          getGlobalStats()
        ]);

        setDeveloperStats(devStats);
        setApps(devApps);
        setGlobalStats(global);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    if (developerAddress) {
      fetchData();
    }
  }, [developerAddress, getDeveloperStats, getAppsByDeveloper, getGlobalStats]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Developer Dashboard</h1>
      
      {/* Developer Stats */}
      {developerStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Total Rewards</h3>
            <p className="text-2xl font-bold text-green-600">{developerStats.totalRewards} XLM</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Apps Registered</h3>
            <p className="text-2xl font-bold text-blue-600">{developerStats.appsCount}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">Transactions</h3>
            <p className="text-2xl font-bold text-purple-600">{developerStats.totalTransactions}</p>
          </div>
        </div>
      )}

      {/* Apps List */}
      {apps.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Your Apps</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {apps.map((app) => (
              <div key={app.appId} className="px-6 py-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-md font-medium text-gray-900">{app.appName}</h4>
                    <p className="text-sm text-gray-500 font-mono">{app.appId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      Created: {new Date(app.createdAt * 1000).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Global Stats */}
      {globalStats && (
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Platform Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{globalStats.totalDevelopers}</p>
              <p className="text-sm text-gray-600">Developers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{globalStats.totalApps}</p>
              <p className="text-sm text-gray-600">Apps</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{globalStats.totalRewardsDistributed}</p>
              <p className="text-sm text-gray-600">Total Rewards (XLM)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{globalStats.totalTransactionsVerified}</p>
              <p className="text-sm text-gray-600">Transactions</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
