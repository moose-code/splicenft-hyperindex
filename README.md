# SpliceNFT HyperIndex Indexer

An [Envio HyperIndex](https://docs.envio.dev) indexer for the SpliceNFT protocol on Ethereum Mainnet.

## Overview

This indexer tracks events from the SpliceNFT contracts:
- **SpliceStyleNFT**: Style token minting, transfers, and permanent URI freezing
- **Splice**: Main NFT minting and transfers
- **ReplaceablePaymentSplitter**: Dynamic payment splitter contracts for royalty distribution

This is **boilerplate** - it indexes all events and saves raw event data. Handler logic for business aggregations can be added as needed.

## Quick Start

1. Get a HyperSync API key from https://envio.dev/app/api-tokens

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Generate types:
   ```bash
   pnpm codegen
   ```

4. Run the indexer:
   ```bash
   pnpm dev
   ```

5. Visit http://localhost:8080 for the GraphQL Playground (password: `testing`)

## Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)

## Documentation

For more information, see the [Envio documentation](https://docs.envio.dev).
