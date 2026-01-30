import {
  SpliceStyleNFT,
  Splice,
  ReplaceablePaymentSplitter,
} from "generated";

// =============================================================================
// SpliceStyleNFT Handlers
// =============================================================================

SpliceStyleNFT.Minted.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    styleTokenId: BigInt(event.params.styleTokenId),
    cap: BigInt(event.params.cap),
    metadataCID: event.params.metadataCID,
  };
  context.SpliceStyleNFT_Minted.set(entity);
});

SpliceStyleNFT.Transfer.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    from: event.params.from,
    to: event.params.to,
    tokenId: event.params.tokenId,
  };
  context.SpliceStyleNFT_Transfer.set(entity);
});

SpliceStyleNFT.PermanentURI.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    value: event.params._value,
    tokenId: event.params._id,
  };
  context.SpliceStyleNFT_PermanentURI.set(entity);
});

// =============================================================================
// Splice Handlers
// =============================================================================

Splice.Minted.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    origin_hash: event.params.origin_hash,
    tokenId: BigInt(event.params.tokenId),
    styleTokenId: BigInt(event.params.styleTokenId),
  };
  context.Splice_Minted.set(entity);
});

Splice.Transfer.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    from: event.params.from,
    to: event.params.to,
    tokenId: event.params.tokenId,
  };
  context.Splice_Transfer.set(entity);
});

// =============================================================================
// ReplaceablePaymentSplitter Handlers (Dynamic Contract)
// =============================================================================

// Note: ReplaceablePaymentSplitter contracts are created dynamically.
// To register them, you would add a contractRegister call on the SpliceStyleNFT.Minted
// event that creates the payment splitter. For now, handlers are provided for when
// contracts are registered.

ReplaceablePaymentSplitter.PayeeReplaced.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contractAddress: event.srcAddress,
    old: event.params.old,
    new_: event.params.new_,
    shares: event.params.shares,
  };
  context.ReplaceablePaymentSplitter_PayeeReplaced.set(entity);
});

ReplaceablePaymentSplitter.PaymentReceived.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contractAddress: event.srcAddress,
    from: event.params.from,
    amount: event.params.amount,
  };
  context.ReplaceablePaymentSplitter_PaymentReceived.set(entity);
});

ReplaceablePaymentSplitter.PaymentReleased.handler(async ({ event, context }) => {
  const entity = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    contractAddress: event.srcAddress,
    to: event.params.to,
    amount: event.params.amount,
  };
  context.ReplaceablePaymentSplitter_PaymentReleased.set(entity);
});
