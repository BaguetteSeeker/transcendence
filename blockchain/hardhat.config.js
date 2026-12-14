require('@nomicfoundation/hardhat-toolbox');

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: '0.8.24',
  networks: {
    // Local test chain (the `blockchain` container). Test ETH only.
    localhost: { url: 'http://127.0.0.1:8545' },
    // Avalanche Fuji testnet, if you want a public test network later:
    // fuji: { url: 'https://api.avax-test.network/ext/bc/C/rpc', chainId: 43113, accounts: [process.env.DEPLOYER_KEY] },
  },
};
