import React from 'react';
import { Cpu, Monitor, HardDrive, DollarSign, TrendingUp, Star } from 'lucide-react';

export function UpgradeRecommendation({ game, userSpecs, isPremium = false }) {
  // Mock upgrade recommendations based on game requirements
  const generateUpgradeRecommendations = () => {
    const recommendations = [];

    // GPU recommendations
    const userGpuScore = getGpuScore(userSpecs.gpu);
    const gameGpuScore = getGpuScore(game.recGpu);
    
    if (userGpuScore < gameGpuScore) {
      recommendations.push({
        component: 'GPU',
        icon: Monitor,
        current: userSpecs.gpu,
        recommended: getRecommendedGpu(game.recGpu),
        reason: `Current GPU may struggle with ${game.title} at recommended settings`,
        performance: '+40-60% FPS improvement',
        price: isPremium ? '$299 - $599' : 'Premium feature',
        priority: 'High'
      });
    }

    // CPU recommendations
    const userCpuScore = getCpuScore(userSpecs.cpu);
    const gameCpuScore = getCpuScore(game.recCpu);
    
    if (userCpuScore < gameCpuScore) {
      recommendations.push({
        component: 'CPU',
        icon: Cpu,
        current: userSpecs.cpu,
        recommended: getRecommendedCpu(game.recCpu),
        reason: `CPU bottleneck may limit performance in ${game.title}`,
        performance: '+20-35% overall performance',
        price: isPremium ? '$199 - $399' : 'Premium feature',
        priority: 'Medium'
      });
    }

    // RAM recommendations
    const userRam = parseInt(userSpecs.ram);
    const gameRam = parseInt(game.recRam);
    
    if (userRam < gameRam) {
      recommendations.push({
        component: 'RAM',
        icon: HardDrive,
        current: userSpecs.ram,
        recommended: `${gameRam * 2}GB DDR4`,
        reason: `Insufficient RAM for optimal ${game.title} performance`,
        performance: '+15-25% load times and stability',
        price: isPremium ? '$60 - $120' : 'Premium feature',
        priority: 'Low'
      });
    }

    return recommendations;
  };

  const getGpuScore = (gpu) => {
    // Simplified GPU scoring for demo
    if (gpu.includes('RTX 40') || gpu.includes('RX 7')) return 95;
    if (gpu.includes('RTX 30') || gpu.includes('RX 6')) return 80;
    if (gpu.includes('RTX 20') || gpu.includes('RX 5')) return 65;
    if (gpu.includes('GTX 16') || gpu.includes('RX 580')) return 50;
    return 30;
  };

  const getCpuScore = (cpu) => {
    // Simplified CPU scoring for demo
    if (cpu.includes('i9') || cpu.includes('Ryzen 9')) return 95;
    if (cpu.includes('i7') || cpu.includes('Ryzen 7')) return 80;
    if (cpu.includes('i5') || cpu.includes('Ryzen 5')) return 65;
    return 50;
  };

  const getRecommendedGpu = (gameGpu) => {
    return 'NVIDIA RTX 4060 or AMD RX 7600';
  };

  const getRecommendedCpu = (gameCpu) => {
    return 'Intel i5-13400F or AMD Ryzen 5 7600';
  };

  const recommendations = generateUpgradeRecommendations();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-400 bg-red-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'Low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <TrendingUp className="w-6 h-6 text-accent" />
        <h4 className="text-xl font-semibold text-text">
          {isPremium ? 'Premium Upgrade Analysis' : 'Basic Recommendations'}
        </h4>
        {isPremium && (
          <div className="px-2 py-1 bg-accent text-black text-xs font-bold rounded">
            PREMIUM
          </div>
        )}
      </div>

      {recommendations.length === 0 ? (
        <div className="text-center py-8">
          <Star className="w-12 h-12 text-accent mx-auto mb-3" />
          <h5 className="text-lg font-semibold text-text mb-2">Excellent Setup!</h5>
          <p className="text-gray-400">
            Your PC already exceeds the recommended requirements for {game.title}.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {recommendations.map((rec, index) => (
            <div key={index} className="border border-gray-700 rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <rec.icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <h5 className="text-lg font-semibold text-text">{rec.component} Upgrade</h5>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  
                  <p className="text-gray-400">{rec.reason}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Current</p>
                      <p className="text-sm text-gray-400">{rec.current}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">Recommended</p>
                      <p className="text-sm text-accent">{rec.recommended}</p>
                    </div>
                  </div>
                  
                  {isPremium && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-700">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-gray-300">{rec.performance}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-gray-300">{rec.price}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isPremium && (
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <h6 className="font-semibold text-accent mb-2">💡 Pro Tips</h6>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Consider upgrading GPU first for immediate visual improvements</li>
                <li>• Check PSU compatibility before upgrading high-end components</li>
                <li>• Monitor temperatures after upgrades to ensure proper cooling</li>
                <li>• Compare prices across multiple retailers for best deals</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}