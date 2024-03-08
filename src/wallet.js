/**
 * @file wallet.js
 * @description Core utility functions for Ethereum wallet operations:
 *              generating wallets, signing messages, and verifying signatures.
 *
 * Built on ethers.js v6.
 */

const { ethers } = require("ethers");

/**
 * Generates a new random Ethereum wallet (keypair).
 * @returns {{ address: string, privateKey: string, mnemonic: string }}
 */
function generateWallet() {
  const wallet = ethers.Wallet.createRandom();

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic.phrase,
  };
}

/**
 * Restores a wallet from an existing mnemonic phrase.
 * @param {string} mnemonic - A 12 or 24-word BIP-39 mnemonic.
 * @returns {{ address: string, privateKey: string }}
 */
function walletFromMnemonic(mnemonic) {
  const wallet = ethers.Wallet.fromPhrase(mnemonic);

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
  };
}

/**
 * Signs an arbitrary message with the given private key.
 * Uses EIP-191 personal_sign format.
 *
 * @param {string} privateKey - The signer's private key (hex).
 * @param {string} message - The plaintext message to sign.
 * @returns {Promise<string>} The resulting signature (hex).
 */
async function signMessage(privateKey, message) {
  const wallet = new ethers.Wallet(privateKey);
  const signature = await wallet.signMessage(message);

  return signature;
}

/**
 * Verifies an EIP-191 signature and recovers the signer address.
 *
 * @param {string} message - The original plaintext message.
 * @param {string} signature - The signature to verify (hex).
 * @returns {string} The recovered signer address.
 */
function verifySignature(message, signature) {
  const recoveredAddress = ethers.verifyMessage(message, signature);

  return recoveredAddress;
}

/**
 * Checks if a given string is a valid Ethereum address.
 * @param {string} address - The address to validate.
 * @returns {boolean}
 */
function isValidAddress(address) {
  return ethers.isAddress(address);
}

/**
 * Converts an address to its EIP-55 checksummed format.
 * @param {string} address - A valid Ethereum address.
 * @returns {string} The checksummed address.
 */
function toChecksumAddress(address) {
  return ethers.getAddress(address);
}

module.exports = {
  generateWallet,
  walletFromMnemonic,
  signMessage,
  verifySignature,
  isValidAddress,
  toChecksumAddress,
};
