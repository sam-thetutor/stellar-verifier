/**
 * TypeScript type definitions for STELLA Verifier SDK
 */

// ===== Configuration Types =====

export interface StellaVerifierConfig {
  /** Network to use (testnet or mainnet) */
  network: 'testnet' | 'mainnet';
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Number of retry attempts for failed requests (default: 3) */
  retryAttempts?: number;
  /** Enable debug logging (default: false) */
  debug?: boolean;
}

// ===== Method Parameter Types =====

export interface RegisterAppParams {
  /** Human-readable application name (max 64 characters) */
  appName: string;
  /** Stellar address of the developer registering the app */
  developerAddress: string;
}

export interface VerifyTransactionParams {
  /** 64-character transaction hash to verify */
  transactionHash: string;
  /** App ID to verify against (from transaction memo) */
  appId: string;
}

export interface GetAppBalanceParams {
  /** App ID to check balance for */
  appId: string;
}

export interface GetAppStatsParams {
  /** App ID to get statistics for */
  appId: string;
}

export interface GetDeveloperStatsParams {
  /** Stellar address of the developer */
  address: string;
}

export interface GetAppsByDeveloperParams {
  /** Stellar address of the developer */
  address: string;
}

export interface GetAppInfoParams {
  /** App ID to get full information for */
  appId: string;
}

export interface GetAppIdByNameParams {
  /** App name to lookup App ID for */
  appName: string;
}

export interface ValidateAppIdParams {
  /** App ID to validate */
  appId: string;
}

export interface ValidateAppNameParams {
  /** App name to validate */
  appName: string;
}

export interface ValidateStellarAddressParams {
  /** Stellar address to validate */
  address: string;
}

export interface ValidateTransactionHashParams {
  /** Transaction hash to validate */
  transactionHash: string;
}

// ===== Response Types =====

export interface AppRegistrationResult {
  /** Whether the registration was successful */
  success: boolean;
  /** Generated UUID-style App ID */
  appId: string;
  /** Human-readable app name */
  appName: string;
  /** Developer's Stellar address */
  developerAddress: string;
  /** Transaction hash of the registration (if successful) */
  transactionHash?: string;
  /** Success or error message */
  message: string;
  /** Error details (if failed) */
  error?: string;
  /** Timestamp of the operation */
  timestamp: string;
}

export interface VerificationResult {
  /** Whether the verification was successful */
  success: boolean;
  /** Transaction hash that was verified */
  transactionHash: string;
  /** App ID used for verification */
  appId: string;
  /** Reward amount earned in XLM (if successful) */
  rewardAmount?: string;
  /** Reward amount in stroops (if successful) */
  rewardAmountStroops?: string;
  /** Success or error message */
  message: string;
  /** Error details (if failed) */
  error?: string;
  /** Error code for programmatic handling */
  errorCode?: string;
  /** Timestamp of the verification */
  timestamp: string;
}

export interface AppStats {
  /** UUID-style App ID */
  appId: string;
  /** Human-readable app name */
  appName: string;
  /** Owner's Stellar address */
  owner: string;
  /** Total rewards earned by this app */
  totalRewards: string;
  /** Total rewards in stroops */
  totalRewardsStroops: string;
  /** Number of verified transactions */
  transactionCount: number;
  /** Average reward per transaction */
  averageRewardPerTransaction: string;
}

export interface DeveloperStats {
  /** Developer's Stellar address */
  address: string;
  /** Total rewards earned across all apps */
  totalRewards: string;
  /** Total rewards in stroops */
  totalRewardsStroops: string;
  /** Total verified transactions */
  totalTransactions: number;
  /** Number of apps registered */
  appsCount: number;
  /** Average reward per transaction */
  averageRewardPerTransaction: string;
  /** List of app names owned by this developer */
  appNames?: string[];
}

export interface AppInfo {
  /** UUID-style App ID */
  appId: string;
  /** Human-readable app name */
  appName: string;
  /** Owner's Stellar address */
  owner: string;
  /** Registration timestamp */
  createdAt: number;
}

export interface GlobalStats {
  /** Total number of developers */
  totalDevelopers: number;
  /** Total number of apps */
  totalApps: number;
  /** Total rewards distributed in XLM */
  totalRewardsDistributed: string;
  /** Total rewards distributed in stroops */
  totalRewardsDistributedStroops: string;
  /** Total transactions verified */
  totalTransactionsVerified: number;
  /** Average reward per transaction */
  averageRewardPerTransaction: string;
  /** Contract address being used */
  contractAddress: string;
  /** Network (testnet/mainnet) */
  network: string;
  /** Last update timestamp */
  lastUpdated: string;
}

// ===== Error Types =====

export class StellaVerifierError extends Error {
  public readonly code: string;
  public readonly details?: any;

  constructor(message: string, code: string, details?: any) {
    super(message);
    this.name = 'StellaVerifierError';
    this.code = code;
    this.details = details;
  }
}

export const ERROR_CODES = {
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
} as const;

// ===== Network Configuration =====

export interface NetworkConfig {
  verifierUrl: string;
  leaderboardUrl: string;
  contractAddress: string;
  horizonUrl: string;
  networkPassphrase: string;
}

export const NETWORK_CONFIG: Record<'testnet' | 'mainnet', NetworkConfig> = {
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
