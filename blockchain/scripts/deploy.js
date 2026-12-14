const hre = require('hardhat');

async function main() {
  const escrow = await hre.ethers.deployContract('Escrow');
  await escrow.waitForDeployment();
  console.log(`Escrow deployed at ${await escrow.getAddress()}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
