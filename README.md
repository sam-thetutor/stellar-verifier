# STELLA Verifier SDK

Official SDK for STELLA Reward transaction verification and app management. Easily integrate STELLA Rewards into your Stellar applications with just a few lines of code.

## 🚀 Features

- ✅ **UUID-based App IDs** - Professional, unique identifiers
- ✅ **Human-readable app names** - Easy app identification
- ✅ **Object-based parameters** - Self-documenting API calls
- ✅ **TypeScript support** - Full type safety and IntelliSense
- ✅ **React hooks** - Easy frontend integration
- ✅ **Network switching** - Testnet/Mainnet support
- ✅ **Automatic retries** - Built-in error handling
- ✅ **Validation utilities** - Input validation helpers

## 📦 Installation

```bash
npm install stella-verifier-sdk
```

## 🎯 Quick Start

### Basic Usage

```typescript
import { StellaVerifier } from 'stella-verifier-sdk';

// Initialize for testnet
const verifier = new StellaVerifier({ network: 'testnet' });

// Register your app
const registration = await verifier.registerApp({
  appName: 'My DeFi Platform',
  developerAddress: 'GAFTF57BRPZR23B23CMZVLOGGIJM5ND2DD7QU7P6QAHPFSGNNYIL5G2V'
});

console.log(`App registered! ID: ${registration.appId}`);
// Output: "App registered! ID: B43A94D3B612-418E-9DF5"

// Verify transactions to earn rewards
const verification = await verifier.verifyTransaction({
  transactionHash: 'cf1bee75d4ac0a216cdd4fa826831424a6d86b345698cfee0a5e9979eb7b946a',
  appId: registration.appId
});

if (verification.success) {
  console.log(`Earned ${verification.rewardAmount} XLM!`);
}
```

### React Integration

```tsx
import { useStellaVerifier } from 'stella-verifier-sdk/react';

function MyComponent() {
  const { registerApp, verifyTransaction, isLoading } = useStellaVerifier({
    network: 'testnet'
  });

  const handleRegister = async () => {
    const result = await registerApp({
      appName: 'My App',
      developerAddress: walletAddress
    });
    
    if (result.success) {
      alert(`App registered! ID: ${result.appId}`);
    }
  };

  return (
    <button onClick={handleRegister} disabled={isLoading}>
      {isLoading ? 'Registering...' : 'Register App'}
    </button>
  );
}
```

## 📚 API Reference

### StellaVerifier Class

#### Constructor

```typescript
new StellaVerifier(config: StellaVerifierConfig)
```

**Parameters:**
- `config.network` - Network to use (`'testnet'` | `'mainnet'`)
- `config.timeout?` - Request timeout in ms (default: 30000)
- `config.retryAttempts?` - Retry attempts (default: 3)
- `config.debug?` - Enable debug logging (default: false)

#### App Management

##### registerApp()

```typescript
await verifier.registerApp({
  appName: string,
  developerAddress: string
}): Promise<AppRegistrationResult>
```

Register a new app with the STELLA Reward system.

**Parameters:**
- `appName` - Human-readable app name (max 64 characters)
- `developerAddress` - Stellar address of the developer

**Returns:**
- `success` - Whether registration was successful
- `appId` - Generated UUID-style App ID
- `appName` - App name
- `developerAddress` - Developer's address
- `transactionHash` - Registration transaction hash
- `message` - Success/error message

##### generateAppId()

```typescript
verifier.generateAppId(): string
```

Generate a UUID-style App ID that fits within Stellar's 28-character memo limit.

**Returns:** UUID-style App ID (e.g., `"B43A94D3B612-418E-9DF5"`)

#### Transaction Verification

##### verifyTransaction()

```typescript
await verifier.verifyTransaction({
  transactionHash: string,
  appId: string
}): Promise<VerificationResult>
```

Verify a transaction and earn rewards.

**Parameters:**
- `transactionHash` - 64-character transaction hash
- `appId` - App ID to verify against

**Returns:**
- `success` - Whether verification was successful
- `rewardAmount` - Reward earned in XLM
- `message` - Success/error message

#### Statistics

##### getAppStats()

```typescript
await verifier.getAppStats({
  appId: string
}): Promise<AppStats>
```

Get statistics for a specific app.

##### getDeveloperStats()

```typescript
await verifier.getDeveloperStats({
  address: string
}): Promise<DeveloperStats>
```

Get statistics for a developer.

##### getAppsByDeveloper()

```typescript
await verifier.getAppsByDeveloper({
  address: string
}): Promise<AppInfo[]>
```

Get all apps created by a developer with names and IDs.

##### getGlobalStats()

```typescript
await verifier.getGlobalStats(): Promise<GlobalStats>
```

Get global platform statistics.

#### Validation

##### validateAppId()

```typescript
verifier.validateAppId({ appId: string }): boolean
```

Validate App ID format.

##### validateAppName()

```typescript
verifier.validateAppName({ appName: string }): boolean
```

Validate app name format.

##### validateStellarAddress()

```typescript
verifier.validateStellarAddress({ address: string }): boolean
```

Validate Stellar address format.

## 🎨 React Hooks

### useStellaVerifier()

```typescript
const {
  registerApp,
  verifyTransaction,
  generateAppId,
  getAppStats,
  getDeveloperStats,
  getGlobalStats,
  isLoading,
  error
} = useStellaVerifier({ network: 'testnet' });
```

### useAppRegistration()

```typescript
const {
  appName,
  setAppName,
  developerAddress,
  setDeveloperAddress,
  previewAppId,
  handleRegister,
  canRegister,
  isLoading
} = useAppRegistration({ network: 'testnet' });
```

## 🌐 Network Configuration

The SDK automatically configures API endpoints based on the network:

- **Testnet**: Uses local development endpoints
- **Mainnet**: Uses production STELLA Verifier endpoints

No additional configuration needed!

## 🛡️ Error Handling

```typescript
import { StellaVerifierError, ERROR_CODES } from 'stella-verifier-sdk';

try {
  await verifier.verifyTransaction({ transactionHash, appId });
} catch (error) {
  if (error instanceof StellaVerifierError) {
    switch (error.code) {
      case ERROR_CODES.INVALID_TRANSACTION_HASH:
        console.log('Invalid transaction hash format');
        break;
      case ERROR_CODES.APP_NOT_FOUND:
        console.log('App not registered');
        break;
      case ERROR_CODES.MEMO_MISMATCH:
        console.log('Transaction memo does not match App ID');
        break;
    }
  }
}
```

## 📖 Examples

Check the `/examples` directory for complete usage examples:

- `basic-usage.js` - Complete Node.js example
- `react-integration.tsx` - React components with hooks

## 🔧 Development

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines and submit pull requests.

## 📞 Support

- GitHub Issues: [stella-reward/verifier-sdk/issues](https://github.com/stella-reward/verifier-sdk/issues)
- Documentation: [docs.stella-reward.com](https://docs.stella-reward.com)
- Email: dev@stella-reward.com
