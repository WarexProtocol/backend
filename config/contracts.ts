import { createPublicClient, createWalletClient, http, type Address } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { baseSepolia } from 'viem/chains';

export const MARKET_FACTORY_COMMUNITY_ABI = [
  {
    type: 'function',
    name: 'createCommunityMarket',
    inputs: [
      { name: 'name', type: 'string', internalType: 'string' },
      { name: 'maturity', type: 'uint256', internalType: 'uint256' },
      { name: 'asset', type: 'address', internalType: 'address' },
      { name: 'feeBPS', type: 'uint256', internalType: 'uint256' },
    ],
    outputs: [{ name: '', type: 'address', internalType: 'address' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    name: 'MarketCreated',
    inputs: [
      { name: 'marketId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'creator', type: 'address', indexed: true, internalType: 'address' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
      { name: 'name', type: 'string', indexed: false, internalType: 'string' },
      { name: 'maturity', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'asset', type: 'address', indexed: false, internalType: 'address' },
    ],
  },
] as const;

export const MARKET_FACTORY_OFFICIAL_ABI = [
  {
    type: 'function',
    name: 'createOfficialMarket',
    inputs: [
      { name: 'name', type: 'string', internalType: 'string' },
      { name: 'maturity', type: 'uint256', internalType: 'uint256' },
      { name: 'asset', type: 'address', internalType: 'address' },
      { name: 'feeBPS', type: 'uint256', internalType: 'uint256' },
    ],
    outputs: [{ name: '', type: 'address', internalType: 'address' }],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    name: 'MarketCreated',
    inputs: [
      { name: 'marketId', type: 'uint256', indexed: true, internalType: 'uint256' },
      { name: 'creator', type: 'address', indexed: true, internalType: 'address' },
      { name: 'market', type: 'address', indexed: true, internalType: 'address' },
      { name: 'name', type: 'string', indexed: false, internalType: 'string' },
      { name: 'maturity', type: 'uint256', indexed: false, internalType: 'uint256' },
      { name: 'asset', type: 'address', indexed: false, internalType: 'address' },
    ],
  },
] as const;

export const MARKET_FACTORY_ADDRESS = '0xD3f35813498468Db3182E29cf1230edBCF065AF8' as Address;

export const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http(),
});

export function createWalletClientFromPrivateKey(privateKey: string) {
  const account = privateKeyToAccount(privateKey as `0x${string}`);

  return createWalletClient({
    account,
    chain: baseSepolia,
    transport: http(),
  });
}
