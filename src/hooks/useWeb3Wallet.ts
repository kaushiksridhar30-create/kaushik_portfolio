import { useCallback, useEffect, useState } from 'react';

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, handler: (...args: unknown[]) => void) => void;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

const CHAIN_NAMES: Record<string, string> = {
  '0x1': 'Ethereum',
  '0xaa36a7': 'Sepolia',
  '0x89': 'Polygon',
  '0x2105': 'Base',
  '0xa4b1': 'Arbitrum',
  '0xa': 'Optimism',
};

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function useWeb3Wallet() {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasProvider = typeof window !== 'undefined' && Boolean(window.ethereum);

  useEffect(() => {
    const provider = window.ethereum;
    if (!provider) return;

    const handleAccountsChanged = (accounts: unknown) => {
      const list = Array.isArray(accounts) ? (accounts as string[]) : [];
      setAddress(list[0] ?? null);
    };

    const handleChainChanged = (nextChainId: unknown) => {
      setChainId(typeof nextChainId === 'string' ? nextChainId : null);
    };

    provider.on?.('accountsChanged', handleAccountsChanged);
    provider.on?.('chainChanged', handleChainChanged);

    return () => {
      provider.removeListener?.('accountsChanged', handleAccountsChanged);
      provider.removeListener?.('chainChanged', handleChainChanged);
    };
  }, []);

  const connect = useCallback(async () => {
    setError(null);
    const provider = window.ethereum;
    if (!provider) {
      setError('No Web3 wallet detected. Install MetaMask to connect.');
      return;
    }

    try {
      setConnecting(true);
      const accounts = (await provider.request({
        method: 'eth_requestAccounts',
      })) as string[];
      const currentChain = (await provider.request({
        method: 'eth_chainId',
      })) as string;

      setAddress(accounts[0] ?? null);
      setChainId(currentChain ?? null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Wallet connection rejected.';
      setError(message);
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setChainId(null);
    setError(null);
  }, []);

  const networkName = chainId
    ? CHAIN_NAMES[chainId.toLowerCase()] ?? `Chain ${parseInt(chainId, 16)}`
    : null;

  return {
    address,
    networkName,
    connecting,
    error,
    hasProvider,
    connect,
    disconnect,
  };
}
