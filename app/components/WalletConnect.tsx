'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { Wallet, LogOut, AlertCircle } from 'lucide-react';

export function WalletConnect() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  const handleConnect = () => {
    connect({ connector: connectors[0] });
  };

  const handleSwitchChain = () => {
    switchChain({ chainId: monadTestnet.id });
  };

  if (!isConnected) {
    return (
      <button
        onClick={handleConnect}
        className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-all shadow-lg"
      >
        <Wallet className="w-5 h-5" />
        Connect Wallet
      </button>
    );
  }

  const isWrongNetwork = chain?.id !== monadTestnet.id;

  return (
    <div className="flex items-center gap-4">
      {isWrongNetwork && (
        <button
          onClick={handleSwitchChain}
          className="flex items-center gap-2 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-all shadow-md"
        >
          <AlertCircle className="w-4 h-4" />
          Switch to Monad
        </button>
      )}
      
      <div className="flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="font-mono text-sm text-gray-300">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </span>
      </div>

      <button
        onClick={() => disconnect()}
        className="flex items-center gap-2 bg-gray-800 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-700 transition-all border border-gray-700"
      >
        <LogOut className="w-4 h-4" />
        Disconnect
      </button>
    </div>
  );
}
