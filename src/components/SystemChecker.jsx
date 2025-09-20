import React, { useState } from 'react';
import { PCSpecsInput } from './PCSpecsInput';
import { GameSearch } from './GameSearch';
import { SpecsComparison } from './SpecsComparison';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Save } from 'lucide-react';

export function SystemChecker({ userSpecs, setUserSpecs }) {
  const [selectedGame, setSelectedGame] = useState(null);
  const [savedSpecs, setSavedSpecs] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSaveSpecs = async () => {
    try {
      await createSession();
      setSavedSpecs(true);
      // In a real app, save to backend
      localStorage.setItem('gamerig-specs', JSON.stringify(userSpecs));
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const isSpecsComplete = userSpecs.cpu && userSpecs.gpu && userSpecs.ram && userSpecs.os;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-text">Check Your PC</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Enter your PC specifications and discover which games you can run perfectly
        </p>
      </div>

      {/* PC Specs Input */}
      <div className="card animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-text">Your PC Specifications</h3>
          {isSpecsComplete && !savedSpecs && (
            <button
              onClick={handleSaveSpecs}
              className="flex items-center space-x-2 px-4 py-2 bg-accent/20 text-accent rounded-md hover:bg-accent/30 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm">Save Specs ($0.50)</span>
            </button>
          )}
        </div>
        <PCSpecsInput userSpecs={userSpecs} setUserSpecs={setUserSpecs} />
      </div>

      {/* Game Search */}
      {isSpecsComplete && (
        <div className="card animate-slide-up">
          <h3 className="text-xl font-semibold text-text mb-6">Select a Game</h3>
          <GameSearch onGameSelect={setSelectedGame} selectedGame={selectedGame} />
        </div>
      )}

      {/* Compatibility Results */}
      {selectedGame && isSpecsComplete && (
        <div className="animate-slide-up">
          <SpecsComparison game={selectedGame} userSpecs={userSpecs} />
        </div>
      )}
    </div>
  );
}