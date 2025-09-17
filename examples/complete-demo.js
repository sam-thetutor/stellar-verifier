/**
 * Complete demo of STELLA Verifier SDK
 * 
 * This example demonstrates the full workflow:
 * 1. SDK initialization
 * 2. App ID generation and validation
 * 3. App registration (simulated)
 * 4. Statistics retrieval
 * 5. Error handling
 */

const { StellaVerifier, generateAppId, StellaVerifierError, ERROR_CODES } = require('../dist/index.js');

async function completeDemo() {
  console.log('🚀 STELLA Verifier SDK - Complete Demo');
  console.log('=====================================\n');

  // 1. Initialize SDK
  console.log('1️⃣ Initializing SDK...');
  const verifier = new StellaVerifier({ 
    network: 'testnet',
    debug: true,
    timeout: 10000,
    retryAttempts: 2
  });

  console.log('✅ SDK initialized for testnet');
  console.log(`   Contract: ${verifier.getNetworkConfig().contractAddress}`);
  console.log(`   Verifier URL: ${verifier.getNetworkConfig().verifierUrl}\n`);

  // 2. Generate and validate App ID
  console.log('2️⃣ Generating UUID-style App ID...');
  const appId = verifier.generateAppId();
  console.log(`✅ Generated App ID: ${appId}`);
  console.log(`   Length: ${appId.length}/28 characters`);
  console.log(`   Valid: ${verifier.validateAppId({ appId })}\n`);

  // 3. Validate inputs
  console.log('3️⃣ Testing validation functions...');
  
  const testCases = [
    {
      name: 'Valid App Name',
      test: () => verifier.validateAppName({ appName: 'My DeFi Platform' }),
      expected: true
    },
    {
      name: 'Invalid App Name (too long)',
      test: () => verifier.validateAppName({ appName: 'A'.repeat(65) }),
      expected: false
    },
    {
      name: 'Valid Stellar Address',
      test: () => verifier.validateStellarAddress({ address: 'GAFTF57BRPZR23B23CMZVLOGGIJM5ND2DD7QU7P6QAHPFSGNNYIL5G2V' }),
      expected: true
    },
    {
      name: 'Invalid Stellar Address',
      test: () => verifier.validateStellarAddress({ address: 'INVALID_ADDRESS' }),
      expected: false
    },
    {
      name: 'Valid Transaction Hash',
      test: () => verifier.validateTransactionHash({ transactionHash: 'cf1bee75d4ac0a216cdd4fa826831424a6d86b345698cfee0a5e9979eb7b946a' }),
      expected: true
    },
    {
      name: 'Invalid Transaction Hash',
      test: () => verifier.validateTransactionHash({ transactionHash: 'invalid_hash' }),
      expected: false
    }
  ];

  testCases.forEach(({ name, test, expected }) => {
    const result = test();
    const status = result === expected ? '✅' : '❌';
    console.log(`   ${status} ${name}: ${result} (expected: ${expected})`);
  });

  console.log('');

  // 4. Test global stats (should work)
  console.log('4️⃣ Testing global statistics...');
  try {
    const globalStats = await verifier.getGlobalStats();
    console.log('✅ Global stats retrieved:');
    console.log(`   Total Developers: ${globalStats.totalDevelopers}`);
    console.log(`   Total Apps: ${globalStats.totalApps}`);
    console.log(`   Total Rewards: ${globalStats.totalRewardsDistributed} XLM`);
    console.log(`   Verified Transactions: ${globalStats.totalTransactionsVerified}\n`);
  } catch (error) {
    console.log('❌ Failed to get global stats:', error.message);
    if (error instanceof StellaVerifierError) {
      console.log(`   Error Code: ${error.code}\n`);
    }
  }

  // 5. Test app registration (will fail without proper backend)
  console.log('5️⃣ Testing app registration...');
  try {
    const registration = await verifier.registerApp({
      appName: 'SDK Demo App',
      developerAddress: 'GAFTF57BRPZR23B23CMZVLOGGIJM5ND2DD7QU7P6QAHPFSGNNYIL5G2V'
    });

    if (registration.success) {
      console.log('✅ App registered successfully!');
      console.log(`   App Name: ${registration.appName}`);
      console.log(`   App ID: ${registration.appId}`);
    }
  } catch (error) {
    console.log('⚠️ App registration test (expected to fail without proper backend):');
    console.log(`   ${error.message}`);
    if (error instanceof StellaVerifierError) {
      console.log(`   Error Code: ${error.code}`);
    }
  }

  console.log('\n🎉 SDK Demo Complete!');
  console.log('\n📖 Usage Summary:');
  console.log('   • Object-based parameters for all methods');
  console.log('   • UUID-style App IDs with 22-character format');
  console.log('   • Built-in validation for all inputs');
  console.log('   • Automatic network configuration');
  console.log('   • TypeScript support with full type definitions');
  console.log('   • React hooks for frontend integration');
}

// Run the demo
completeDemo().catch(console.error);
