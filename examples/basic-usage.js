/**
 * Basic usage example for STELLA Verifier SDK
 * 
 * This example shows how to:
 * 1. Initialize the SDK
 * 2. Register an app
 * 3. Verify transactions
 * 4. Get statistics
 */

const { StellaVerifier } = require('stella-verifier-sdk');

async function basicExample() {
  console.log('🚀 STELLA Verifier SDK - Basic Example\n');

  // 1. Initialize the SDK for testnet
  const verifier = new StellaVerifier({ 
    network: 'testnet',
    debug: true 
  });

  console.log('✅ SDK initialized for testnet\n');

  try {
    // 2. Register an app
    console.log('📝 Registering a new app...');
    
    const registration = await verifier.registerApp({
      appName: 'My Demo DeFi App',
      developerAddress: 'GAFTF57BRPZR23B23CMZVLOGGIJM5ND2DD7QU7P6QAHPFSGNNYIL5G2V'
    });

    if (registration.success) {
      console.log('🎉 App registered successfully!');
      console.log(`   App Name: ${registration.appName}`);
      console.log(`   App ID: ${registration.appId}`);
      console.log(`   Transaction: ${registration.transactionHash}\n`);

      // 3. Verify a transaction (example)
      console.log('🔍 Verifying a transaction...');
      
      const verification = await verifier.verifyTransaction({
        transactionHash: 'cf1bee75d4ac0a216cdd4fa826831424a6d86b345698cfee0a5e9979eb7b946a',
        appId: registration.appId
      });

      if (verification.success) {
        console.log('💰 Transaction verified!');
        console.log(`   Reward: ${verification.rewardAmount} XLM`);
      } else {
        console.log('❌ Verification failed:', verification.error);
      }

      // 4. Get app statistics
      console.log('\n📊 Getting app statistics...');
      
      const appStats = await verifier.getAppStats({
        appId: registration.appId
      });

      console.log('📈 App Stats:');
      console.log(`   Name: ${appStats.appName}`);
      console.log(`   Total Rewards: ${appStats.totalRewards} XLM`);
      console.log(`   Transactions: ${appStats.transactionCount}`);

      // 5. Get developer statistics
      console.log('\n👤 Getting developer statistics...');
      
      const devStats = await verifier.getDeveloperStats({
        address: registration.developerAddress
      });

      console.log('📈 Developer Stats:');
      console.log(`   Total Rewards: ${devStats.totalRewards} XLM`);
      console.log(`   Apps Count: ${devStats.appsCount}`);
      console.log(`   Total Transactions: ${devStats.totalTransactions}`);

      // 6. Get global platform statistics
      console.log('\n🌍 Getting global platform statistics...');
      
      const globalStats = await verifier.getGlobalStats();

      console.log('📈 Global Stats:');
      console.log(`   Total Developers: ${globalStats.totalDevelopers}`);
      console.log(`   Total Apps: ${globalStats.totalApps}`);
      console.log(`   Total Rewards Distributed: ${globalStats.totalRewardsDistributed} XLM`);

    } else {
      console.log('❌ App registration failed:', registration.error);
    }

  } catch (error) {
    console.error('💥 Error:', error.message);
    if (error.code) {
      console.error('   Error Code:', error.code);
    }
  }
}

// Run the example
if (require.main === module) {
  basicExample().catch(console.error);
}

module.exports = { basicExample };
