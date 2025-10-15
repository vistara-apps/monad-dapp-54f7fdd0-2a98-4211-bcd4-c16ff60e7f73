'use client';

import { useState } from 'react';
import { ProofLevel } from '../types';
import { X, Plus } from 'lucide-react';

interface RitualDesignerProps {
  onClose: () => void;
  onSubmit: (ritual: any) => void;
}

export function RitualDesigner({ onClose, onSubmit }: RitualDesignerProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    intent: '',
    cadence: 'daily',
    timeWindow: '',
    proofLevel: 'simple_ack' as ProofLevel,
    importance: 5,
    privacySetting: 'shared' as 'private' | 'shared',
    graceCount: 1,
  });

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Design New Ritual</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      step > s ? 'bg-purple-600' : 'bg-gray-800'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Ritual Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  placeholder="e.g., Morning Coffee Together"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Intent & Purpose
                </label>
                <textarea
                  value={formData.intent}
                  onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 h-32"
                  placeholder="What do you hope to achieve with this ritual?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cadence
                </label>
                <select
                  value={formData.cadence}
                  onChange={(e) => setFormData({ ...formData, cadence: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Time Window
                </label>
                <input
                  type="text"
                  value={formData.timeWindow}
                  onChange={(e) => setFormData({ ...formData, timeWindow: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  placeholder="e.g., 7:00 AM - 9:00 AM"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Proof Level
                </label>
                <select
                  value={formData.proofLevel}
                  onChange={(e) => setFormData({ ...formData, proofLevel: e.target.value as ProofLevel })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="simple_ack">Simple Acknowledgment</option>
                  <option value="photo">Photo Evidence</option>
                  <option value="text_sum">Text Summary</option>
                  <option value="smart_contract">On-Chain Verification</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Importance: {formData.importance}/10
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.importance}
                  onChange={(e) => setFormData({ ...formData, importance: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Privacy Setting
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setFormData({ ...formData, privacySetting: 'private' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.privacySetting === 'private'
                        ? 'border-purple-500 bg-purple-900 bg-opacity-20'
                        : 'border-gray-700 bg-gray-800'
                    }`}
                  >
                    <div className="text-white font-semibold mb-1">Private</div>
                    <div className="text-sm text-gray-400">Only you can see</div>
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, privacySetting: 'shared' })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.privacySetting === 'shared'
                        ? 'border-purple-500 bg-purple-900 bg-opacity-20'
                        : 'border-gray-700 bg-gray-800'
                    }`}
                  >
                    <div className="text-white font-semibold mb-1">Shared</div>
                    <div className="text-sm text-gray-400">Visible to space members</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Grace Count
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  value={formData.graceCount}
                  onChange={(e) => setFormData({ ...formData, graceCount: parseInt(e.target.value) })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
                <p className="text-sm text-gray-400 mt-2">
                  Number of times you can miss before it affects your trust score
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-700">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-all border border-gray-700"
              >
                Previous
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="ml-auto px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-md"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="ml-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all shadow-md flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Create Ritual
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
