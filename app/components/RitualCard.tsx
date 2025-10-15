'use client';

import { Ritual } from '../types';
import { Calendar, Target, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

interface RitualCardProps {
  ritual: Ritual;
  onMarkComplete: (id: string) => void;
}

export function RitualCard({ ritual, onMarkComplete }: RitualCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed_as_planned':
        return 'bg-green-900 border-green-700 text-green-300';
      case 'completed_with_grace':
        return 'bg-blue-900 border-blue-700 text-blue-300';
      case 'missed':
        return 'bg-red-900 border-red-700 text-red-300';
      default:
        return 'bg-gray-800 border-gray-700 text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed_as_planned':
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case 'completed_with_grace':
        return <Clock className="w-5 h-5 text-blue-400" />;
      case 'missed':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      default:
        return <Calendar className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className={`rounded-lg border-2 p-6 transition-all ${getStatusColor(ritual.status)}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {getStatusIcon(ritual.status)}
          <div>
            <h3 className="text-lg font-semibold text-white">{ritual.name}</h3>
            <p className="text-sm text-gray-400">{ritual.cadence}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-medium text-purple-300">{ritual.importance}/10</span>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4">{ritual.intent}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-gray-400">
          Next: {ritual.nextScheduled.toLocaleDateString()}
        </div>
        <div className="text-sm text-gray-400">
          Completion: {ritual.completionRate}%
        </div>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
        <div
          className="bg-purple-500 h-2 rounded-full transition-all"
          style={{ width: `${ritual.completionRate}%` }}
        ></div>
      </div>

      {ritual.status === 'scheduled' && (
        <button
          onClick={() => onMarkComplete(ritual.id)}
          className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-all shadow-md"
        >
          Mark Complete
        </button>
      )}
    </div>
  );
}
