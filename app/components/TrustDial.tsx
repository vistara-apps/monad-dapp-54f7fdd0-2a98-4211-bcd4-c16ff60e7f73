'use client';

import { TrustMetrics } from '../types';
import { TrendingUp, Heart, Users, Award } from 'lucide-react';

interface TrustDialProps {
  metrics: TrustMetrics;
}

export function TrustDial({ metrics }: TrustDialProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-green-600 to-green-400';
    if (score >= 60) return 'from-blue-600 to-blue-400';
    if (score >= 40) return 'from-yellow-600 to-yellow-400';
    return 'from-red-600 to-red-400';
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <Heart className="w-6 h-6 text-purple-400" />
        Relationship Health
      </h2>

      <div className="flex items-center justify-center mb-8">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-700"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${(metrics.overallScore / 100) * 553} 553`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" className={`${getScoreGradient(metrics.overallScore).split(' ')[0].replace('from-', 'text-')}`} stopColor="currentColor" />
                <stop offset="100%" className={`${getScoreGradient(metrics.overallScore).split(' ')[1].replace('to-', 'text-')}`} stopColor="currentColor" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className={`text-5xl font-bold ${getScoreColor(metrics.overallScore)}`}>
              {metrics.overallScore}
            </span>
            <span className="text-sm text-gray-400 mt-1">Trust Index</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-400">Adherence</span>
          </div>
          <div className={`text-2xl font-bold ${getScoreColor(metrics.adherenceScore)}`}>
            {metrics.adherenceScore}%
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-400">Depth</span>
          </div>
          <div className={`text-2xl font-bold ${getScoreColor(metrics.depthScore)}`}>
            {metrics.depthScore}%
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-400">Reciprocity</span>
          </div>
          <div className={`text-2xl font-bold ${getScoreColor(metrics.reciprocityScore)}`}>
            {metrics.reciprocityScore}%
          </div>
        </div>
      </div>
    </div>
  );
}
