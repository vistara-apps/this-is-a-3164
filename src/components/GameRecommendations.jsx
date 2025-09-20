import React, { useState, useMemo } from 'react';
import { GameCard } from './GameCard';
import { MOCK_GAMES } from '../data/mockGames';
import { Star, Filter, Gamepad2 } from 'lucide-react';

export function GameRecommendations({ userSpecs }) {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [performanceFilter, setPerformanceFilter] = useState('all');

  const isSpecsComplete = userSpecs.cpu && userSpecs.gpu && userSpecs.ram && userSpecs.os;

  // Calculate compatibility for each game
  const gamesWithCompatibility = useMemo(() => {
    return MOCK_GAMES.map(game => {
      const compatibility = calculateGameCompatibility(game, userSpecs);
      return { ...game, compatibility };
    });
  }, [userSpecs]);

  // Filter and sort games
  const filteredGames = useMemo(() => {
    let filtered = gamesWithCompatibility;

    // Filter by genre
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(game => game.genre.toLowerCase().includes(selectedGenre.toLowerCase()));
    }

    // Filter by performance
    if (performanceFilter !== 'all') {
      filtered = filtered.filter(game => game.compatibility === performanceFilter);
    }

    // Sort by compatibility (go > maybe > no)
    filtered.sort((a, b) => {
      const scoreMap = { go: 3, maybe: 2, no: 1 };
      return scoreMap[b.compatibility] - scoreMap[a.compatibility];
    });

    return filtered;
  }, [gamesWithCompatibility, selectedGenre, performanceFilter]);

  const calculateGameCompatibility = (game, specs) => {
    if (!specs.cpu || !specs.gpu || !specs.ram) return 'no';
    
    // Simplified compatibility calculation
    const gpuScore = getGpuScore(specs.gpu);
    const gameGpuScore = getGpuScore(game.recGpu);
    const ramValue = parseInt(specs.ram) || 0;
    const gameRamValue = parseInt(game.recRam) || 16;

    if (gpuScore >= gameGpuScore && ramValue >= gameRamValue) return 'go';
    if (gpuScore >= gameGpuScore * 0.7 && ramValue >= gameRamValue * 0.75) return 'maybe';
    return 'no';
  };

  const getGpuScore = (gpu) => {
    if (gpu.includes('RTX 40') || gpu.includes('RX 7')) return 95;
    if (gpu.includes('RTX 30') || gpu.includes('RX 6')) return 80;
    if (gpu.includes('RTX 20') || gpu.includes('RX 5')) return 65;
    if (gpu.includes('GTX 16') || gpu.includes('RX 580')) return 50;
    return 30;
  };

  const getGenres = () => {
    const genres = [...new Set(MOCK_GAMES.map(game => game.genre))];
    return genres;
  };

  const getCompatibilityStats = () => {
    const stats = gamesWithCompatibility.reduce((acc, game) => {
      acc[game.compatibility] = (acc[game.compatibility] || 0) + 1;
      return acc;
    }, {});
    return stats;
  };

  if (!isSpecsComplete) {
    return (
      <div className="text-center py-12">
        <Gamepad2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-text mb-2">Complete Your PC Specs First</h3>
        <p className="text-gray-400">Go to System Check to enter your PC specifications for personalized recommendations.</p>
      </div>
    );
  }

  const stats = getCompatibilityStats();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-text">Game Recommendations</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Discover games perfectly matched to your PC specifications
        </p>
      </div>

      {/* Compatibility Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up">
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Star className="w-6 h-6 text-accent" />
          </div>
          <h4 className="text-2xl font-bold text-accent">{stats.go || 0}</h4>
          <p className="text-sm text-gray-400">Excellent Performance</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-yellow-500/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Star className="w-6 h-6 text-yellow-400" />
          </div>
          <h4 className="text-2xl font-bold text-yellow-400">{stats.maybe || 0}</h4>
          <p className="text-sm text-gray-400">Playable Games</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-red-500/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Star className="w-6 h-6 text-red-400" />
          </div>
          <h4 className="text-2xl font-bold text-red-400">{stats.no || 0}</h4>
          <p className="text-sm text-gray-400">Need Upgrades</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card animate-slide-up">
        <div className="flex items-center space-x-3 mb-6">
          <Filter className="w-5 h-5 text-accent" />
          <h4 className="text-lg font-semibold text-text">Filter Games</h4>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Genre Filter */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">Genre</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="input-field"
            >
              <option value="all">All Genres</option>
              {getGenres().map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Performance Filter */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">Performance</label>
            <select
              value={performanceFilter}
              onChange={(e) => setPerformanceFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Performance Levels</option>
              <option value="go">Excellent Performance</option>
              <option value="maybe">Playable</option>
              <option value="no">Needs Upgrades</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recommended Games */}
      <div className="animate-slide-up">
        <h4 className="text-xl font-semibold text-text mb-6">
          {filteredGames.length} Games Found
        </h4>
        
        {filteredGames.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No games found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <div key={game.gameId} className="relative">
                <GameCard
                  game={game}
                  onSelect={() => {}}
                  variant={game.compatibility === 'go' ? 'premium' : 'default'}
                />
                {/* Compatibility Badge */}
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold compatibility-${game.compatibility}`}>
                  {game.compatibility === 'go' && 'EXCELLENT'}
                  {game.compatibility === 'maybe' && 'PLAYABLE'}
                  {game.compatibility === 'no' && 'UPGRADE NEEDED'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}