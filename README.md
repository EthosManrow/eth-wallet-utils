# Ethereum Wallet Utilities

A lightweight Node.js utility library for common Ethereum wallet operations — generating wallets, signing messages, verifying signatures, and address validation.

## Stack

| Layer | Tool |
|---|---|
| Runtime | Node.js |
| Library | ethers.js v6 |

## Project Structure

```
├── src/
│   ├── wallet.js    # Core utility functions
│   └── index.js     # CLI demo
├── package.json
└── README.md
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the demo
npm start
```

## Features

| Function | Description |
|---|---|
| `generateWallet()` | Creates a new random wallet with mnemonic |
| `walletFromMnemonic(phrase)` | Restores a wallet from a BIP-39 mnemonic |
| `signMessage(key, msg)` | Signs a message using EIP-191 personal_sign |
| `verifySignature(msg, sig)` | Recovers the signer address from a signature |
| `isValidAddress(addr)` | Checks if a string is a valid Ethereum address |
| `toChecksumAddress(addr)` | Converts to EIP-55 checksummed format |

## Sample Output

```
=======================================================
  Ethereum Wallet Utilities — Demo
=======================================================

1. Generating a new wallet...
   Address    : 0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B
   Private Key: 0x4c0883a6...
   Mnemonic   : abandon ability able...

2. Restoring wallet from mnemonic...
   Restored   : 0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B
   Match      : YES

3. Signing message: "Verify ownership of this wallet"
   Signature  : 0x3a1f4b2c8d...

4. Verifying signature...
   Recovered  : 0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B
   Valid      : YES
```

## License

MIT
