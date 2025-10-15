'use client';

import { RelationshipSpace } from '../types';
import { Users, Target, TrendingUp } from 'lucide-react';

interface SpaceCardProps {
  space: RelationshipSpace;
  onSelect: (id: string) => void;
}

export function SpaceCard({ space, onSelect }: SpaceCardProps) {
  const getTrustColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <button
      onClick={() => onSelect(space.id)}
      className="w-full bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-500 transition-all text-left group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
            {space.name}
          </h3>
          <p className="text-sm text-gray-400 mt-1">{space.description}</p>
        </div>
        <div className={`text-2xl font-bold ${getTrustColor(space.trustIndex)}`}>
          {space.trustIndex}
        </div>
      </div>

      <div className="flex items-center gap-6 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <span>{space.members.length} members</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4" />
          <span>{space.ritualCount} rituals</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          <span>Trust Index</span>
        </div>
      </div>
    </button>
  );
}
