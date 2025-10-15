'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useSwitchChain } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from './providers';
import { WalletConnect } from './components/WalletConnect';
import { RitualCard } from './components/RitualCard';
import { TrustDial } from './components/TrustDial';
import { SpaceCard } from './components/SpaceCard';
import { RitualDesigner } from './components/RitualDesigner';
import { Ritual, RelationshipSpace, TrustMetrics } from './types';
import { Plus, Home, Calendar, BarChart3, Settings } from 'lucide-react';

export default function Page() {
  const { address, isConnected, chain } = useAccount();
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const [activeTab, setActiveTab] = useState<'spaces' | 'rituals' | 'analytics'>('spaces');
  const [showRitualDesigner, setShowRitualDesigner] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);

  // Mock data
  const [spaces] = useState<RelationshipSpace[]>([
    {
      id: '1',
      name: 'Partnership',
      description: 'Building our life together',
      members: ['0x123...', '0x456...'],
      trustIndex: 87,
      ritualCount: 12,
    },
    {
      id: '2',
      name: 'Family Circle',
      description: 'Staying connected with loved ones',
      members: ['0x123...', '0x789...', '0xabc...'],
      trustIndex: 72,
      ritualCount: 8,
    },
  ]);

  const [rituals, setRituals] = useState<Ritual[]>([
    {
      id: '1',
      name: 'Morning Coffee Together',
      intent: 'Start each day connected and aligned',
      cadence: 'Daily',
      timeWindow: '7:00 AM - 9:00 AM',
      proofLevel: 'simple_ack',
      importance: 8,
      privacySetting: 'shared',
      graceCount: 2,
      createdAt: new Date('2024-01-01'),
      nextScheduled: new Date('2024-01-15'),
      status: 'scheduled',
      completionRate: 85,
    },
    {
      id: '2',
      name: 'Weekly Date Night',
      intent: 'Maintain romance and quality time',
      cadence: 'Weekly',
      timeWindow: 'Friday 7:00 PM',
      proofLevel: 'photo',
      importance: 9,
      privacySetting: 'shared',
      graceCount: 1,
      createdAt: new Date('2024-01-01'),
      nextScheduled: new Date('2024-01-19'),
      status: 'completed_as_planned',
      completionRate: 92,
    },
    {
      id: '3',
      name: 'Gratitude Sharing',
      intent: 'Express appreciation and build positivity',
      cadence: 'Daily',
      timeWindow: 'Before bed',
      proofLevel: 'text_sum',
      importance: 7,
      privacySetting: 'shared',
      graceCount: 3,
      createdAt: new Date('2024-01-01'),
      nextScheduled: new Date('2024-01-15'),
      status: 'scheduled',
      completionRate: 78,
    },
  ]);

  const trustMetrics: TrustMetrics = {
    adherenceScore: 85,
    depthScore: 78,
    reciprocityScore: 82,
    overallScore: 82,
  };

  const handleMarkComplete = async (ritualId: string) => {
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    // Update ritual status
    setRituals(rituals.map(r => 
      r.id === ritualId 
        ? { ...r, status: 'completed_as_planned' as const }
        : r
    ));

    // Optional: Send on-chain transaction for proof
    try {
      await sendTransaction({
        to: '0x0000000000000000000000000000000000000000',
        value: parseEther('0'),
        data: `0x${Buffer.from(`ritual_complete_${ritualId}`).toString('hex')}`,
      });
    } catch (error) {
      console.error('Transaction failed:', error);
    }
  };

  const handleCreateRitual = (ritualData: any) => {
    const newRitual: Ritual = {
      id: Date.now().toString(),
      ...ritualData,
      createdAt: new Date(),
      nextScheduled: new Date(Date.now() + 86400000),
      status: 'scheduled' as const,
      completionRate: 0,
    };
    setRituals([...rituals, newRitual]);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Relationship Operating System</h1>
              <p className="text-sm text-gray-400 mt-1">Design, agree, and live rituals that strengthen relationships</p>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {!isConnected ? (
        <div className="flex items-center justify-center min-h-[calc(100vh-120px)]">
          <div className="text-center">
            <div className="w-24 h-24 bg-purple-900 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-purple-500">
              <Home className="w-12 h-12 text-purple-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to ROS</h2>
            <p className="text-gray-400 mb-8 max-w-md">
              Connect your wallet to start building stronger relationships through intentional rituals and agreements.
            </p>
            <div className="flex items-center justify-center">
              <WalletConnect />
            </div>
          </div>
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Navigation Tabs */}
          <div className="flex items-center gap-4 mb-8 border-b border-gray-800">
            <button
              onClick={() => setActiveTab('spaces')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
                activeTab === 'spaces'
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Home className="w-5 h-5" />
              Spaces
            </button>
            <button
              onClick={() => setActiveTab('rituals')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
                activeTab === 'rituals'
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Calendar className="w-5 h-5" />
              Rituals
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
                activeTab === 'analytics'
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Analytics
            </button>
          </div>

          {/* Spaces Tab */}
          {activeTab === 'spaces' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Your Relationship Spaces</h2>
                <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-all shadow-md">
                  <Plus className="w-5 h-5" />
                  New Space
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {spaces.map((space) => (
                  <SpaceCard
                    key={space.id}
                    space={space}
                    onSelect={setSelectedSpace}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Rituals Tab */}
          {activeTab === 'rituals' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Active Rituals</h2>
                <button
                  onClick={() => setShowRitualDesigner(true)}
                  className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-all shadow-md"
                >
                  <Plus className="w-5 h-5" />
                  Design Ritual
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rituals.map((ritual) => (
                  <RitualCard
                    key={ritual.id}
                    ritual={ritual}
                    onMarkComplete={handleMarkComplete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">Relationship Analytics</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TrustDial metrics={trustMetrics} />
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-white font-medium">Weekly Date Night completed</p>
                        <p className="text-sm text-gray-400">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-white font-medium">Morning Coffee Together completed</p>
                        <p className="text-sm text-gray-400">5 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-white font-medium">New ritual created: Gratitude Sharing</p>
                        <p className="text-sm text-gray-400">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Ritual Designer Modal */}
      {showRitualDesigner && (
        <RitualDesigner
          onClose={() => setShowRitualDesigner(false)}
          onSubmit={handleCreateRitual}
        />
      )}
    </div>
  );
}
