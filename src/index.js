/**
 * @file index.js
 * @description Simple CLI demo that exercises the wallet utility functions.
 *
 * Usage:
 *   node src/index.js
 */

const {
  generateWallet,
  walletFromMnemonic,
  signMessage,
  verifySignature,
  isValidAddress,
  toChecksumAddress,
} = require("./wallet");

async function main() {
  console.log("=".repeat(55));
  console.log("  Ethereum Wallet Utilities — Demo");
  console.log("=".repeat(55));

  // --- 1. Generate a new wallet ---
  console.log("\n1. Generating a new wallet...\n");
  const wallet = generateWallet();
  console.log(`   Address    : ${wallet.address}`);
  console.log(`   Private Key: ${wallet.privateKey.slice(0, 10)}...`);
  console.log(`   Mnemonic   : ${wallet.mnemonic.split(" ").slice(0, 3).join(" ")}...`);

  // --- 2. Restore from mnemonic ---
  console.log("\n2. Restoring wallet from mnemonic...\n");
  const restored = walletFromMnemonic(wallet.mnemonic);
  console.log(`   Restored   : ${restored.address}`);
  console.log(`   Match      : ${restored.address === wallet.address ? "YES" : "NO"}`);

  // --- 3. Sign a message ---
  const message = "Verify ownership of this wallet";
  console.log(`\n3. Signing message: "${message}"\n`);
  const signature = await signMessage(wallet.privateKey, message);
  console.log(`   Signature  : ${signature.slice(0, 20)}...`);

  // --- 4. Verify the signature ---
  console.log("\n4. Verifying signature...\n");
  const recovered = verifySignature(message, signature);
  console.log(`   Recovered  : ${recovered}`);
  console.log(`   Valid      : ${recovered === wallet.address ? "YES" : "NO"}`);

  // --- 5. Address utilities ---
  console.log("\n5. Address utilities\n");
  console.log(`   Valid address?   : ${isValidAddress(wallet.address)}`);
  console.log(`   Checksum format  : ${toChecksumAddress(wallet.address.toLowerCase())}`);

  console.log("\n" + "=".repeat(55));
  console.log("  Demo complete.");
  console.log("=".repeat(55));
}

main().catch(console.error);
