import React, { useState } from 'react';
import { GameSearch } from './GameSearch';
import { UpgradeRecommendation } from './UpgradeRecommendation';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { TrendingUp, Lock } from 'lucide-react';

export function UpgradeAdvisor({ userSpecs }) {
  const [selectedGame, setSelectedGame] = useState(null);
  const [showPremiumReport, setShowPremiumReport] = useState(false);
  const { createSession } = usePaymentContext();

  const handleGetPremiumReport = async () => {
    try {
      await createSession();
      setShowPremiumReport(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const isSpecsComplete = userSpecs.cpu && userSpecs.gpu && userSpecs.ram && userSpecs.os;

  if (!isSpecsComplete) {
    return (
      <div className="text-center py-12">
        <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-text mb-2">Complete Your PC Specs First</h3>
        <p className="text-gray-400">Go to System Check to enter your PC specifications.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-text">Upgrade Advisor</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Get personalized hardware recommendations to optimize your gaming performance
        </p>
      </div>

      {/* Game Selection */}
      <div className="card animate-slide-up">
        <h3 className="text-xl font-semibold text-text mb-6">Choose Your Target Game</h3>
        <GameSearch onGameSelect={setSelectedGame} selectedGame={selectedGame} />
      </div>

      {/* Upgrade Recommendations */}
      {selectedGame && (
        <div className="space-y-6">
          {/* Basic Recommendations */}
          <UpgradeRecommendation 
            game={selectedGame} 
            userSpecs={userSpecs}
            isPremium={false}
          />

          {/* Premium Report CTA */}
          {!showPremiumReport && (
            <div className="card border-accent/30 animate-slide-up">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Lock className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-text mb-2">Premium Upgrade Analysis</h4>
                  <p className="text-gray-400 mb-4">
                    Get detailed component analysis, price comparisons, performance benchmarks, 
                    and step-by-step upgrade guides tailored to your budget.
                  </p>
                  <button
                    onClick={handleGetPremiumReport}
                    className="btn-primary"
                  >
                    Get Premium Report - $1.99
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Premium Report */}
          {showPremiumReport && (
            <UpgradeRecommendation 
              game={selectedGame} 
              userSpecs={userSpecs}
              isPremium={true}
            />
          )}
        </div>
      )}
    </div>
  );
}