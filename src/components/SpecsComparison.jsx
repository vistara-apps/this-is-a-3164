import React from 'react';
import { Check, X, AlertTriangle, Zap } from 'lucide-react';

export function SpecsComparison({ game, userSpecs }) {
  // Simplified compatibility logic for demo
  const checkCompatibility = (userSpec, minReq, recReq) => {
    // This is a simplified check - in reality, you'd need a more sophisticated comparison
    const userValue = extractNumeric(userSpec);
    const minValue = extractNumeric(minReq);
    const recValue = extractNumeric(recReq);
    
    if (userValue >= recValue) return 'go';
    if (userValue >= minValue) return 'maybe';
    return 'no';
  };

  const extractNumeric = (spec) => {
    // Extract numbers for basic comparison
    const matches = spec.match(/\d+/g);
    return matches ? parseInt(matches[0]) : 0;
  };

  const cpuCompatibility = checkCompatibility(userSpecs.cpu, game.minCpu, game.recCpu);
  const gpuCompatibility = checkCompatibility(userSpecs.gpu, game.minGpu, game.recGpu);
  const ramCompatibility = checkCompatibility(userSpecs.ram, game.minRam, game.recRam);

  const getOverallCompatibility = () => {
    const scores = [cpuCompatibility, gpuCompatibility, ramCompatibility];
    if (scores.every(s => s === 'go')) return 'go';
    if (scores.includes('no')) return 'no';
    return 'maybe';
  };

  const overallCompatibility = getOverallCompatibility();

  const getCompatibilityIcon = (status) => {
    switch (status) {
      case 'go': return <Check className="w-5 h-5" />;
      case 'maybe': return <AlertTriangle className="w-5 h-5" />;
      case 'no': return <X className="w-5 h-5" />;
      default: return null;
    }
  };

  const getCompatibilityText = (status) => {
    switch (status) {
      case 'go': return 'Excellent Performance';
      case 'maybe': return 'Playable with Compromises';
      case 'no': return 'Not Recommended';
      default: return 'Unknown';
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-16 h-16 bg-gray-700 rounded-lg overflow-hidden">
          <img
            src={game.image || `https://via.placeholder.com/64x64/333/666?text=${game.title.charAt(0)}`}
            alt={game.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-text">{game.title}</h3>
          <p className="text-gray-400">{game.genre}</p>
        </div>
      </div>

      {/* Overall Compatibility */}
      <div className={`rounded-lg p-4 mb-6 flex items-center space-x-3 compatibility-${overallCompatibility}`}>
        {getCompatibilityIcon(overallCompatibility)}
        <div>
          <h4 className="font-semibold">{getCompatibilityText(overallCompatibility)}</h4>
          <p className="text-sm opacity-80">
            {overallCompatibility === 'go' && 'Your PC exceeds the recommended requirements.'}
            {overallCompatibility === 'maybe' && 'Your PC meets minimum requirements but may need setting adjustments.'}
            {overallCompatibility === 'no' && 'Your PC does not meet minimum requirements.'}
          </p>
        </div>
      </div>

      {/* Detailed Comparison */}
      <div className="space-y-4">
        <h4 className="font-semibold text-text flex items-center space-x-2">
          <Zap className="w-4 h-4" />
          <span>Detailed Analysis</span>
        </h4>

        {/* CPU */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 bg-bg rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-400">CPU</p>
            <p className="text-sm text-text">{userSpecs.cpu}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Minimum</p>
            <p className="text-sm text-text">{game.minCpu}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Recommended</p>
            <p className="text-sm text-text">{game.recCpu}</p>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full compatibility-${cpuCompatibility}`}>
            {getCompatibilityIcon(cpuCompatibility)}
            <span className="text-sm font-medium capitalize">{cpuCompatibility}</span>
          </div>
        </div>

        {/* GPU */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 bg-bg rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-400">GPU</p>
            <p className="text-sm text-text">{userSpecs.gpu}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Minimum</p>
            <p className="text-sm text-text">{game.minGpu}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Recommended</p>
            <p className="text-sm text-text">{game.recGpu}</p>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full compatibility-${gpuCompatibility}`}>
            {getCompatibilityIcon(gpuCompatibility)}
            <span className="text-sm font-medium capitalize">{gpuCompatibility}</span>
          </div>
        </div>

        {/* RAM */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 bg-bg rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-400">RAM</p>
            <p className="text-sm text-text">{userSpecs.ram}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Minimum</p>
            <p className="text-sm text-text">{game.minRam}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Recommended</p>
            <p className="text-sm text-text">{game.recRam}</p>
          </div>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full compatibility-${ramCompatibility}`}>
            {getCompatibilityIcon(ramCompatibility)}
            <span className="text-sm font-medium capitalize">{ramCompatibility}</span>
          </div>
        </div>
      </div>
    </div>
  );
}