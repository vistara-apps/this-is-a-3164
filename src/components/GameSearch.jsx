import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { GameCard } from './GameCard';
import { MOCK_GAMES } from '../data/mockGames';

export function GameSearch({ onGameSelect, selectedGame }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredGames, setFilteredGames] = useState(MOCK_GAMES.slice(0, 8));

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      setFilteredGames(MOCK_GAMES.slice(0, 8));
    } else {
      const filtered = MOCK_GAMES.filter(game =>
        game.title.toLowerCase().includes(term.toLowerCase()) ||
        game.genre.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredGames(filtered);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for games..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="input-field pl-12"
        />
      </div>

      {/* Popular Games */}
      {searchTerm === '' && (
        <div>
          <h4 className="text-lg font-semibold text-text mb-4">Popular Games</h4>
        </div>
      )}

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredGames.map((game) => (
          <GameCard
            key={game.gameId}
            game={game}
            onSelect={() => onGameSelect(game)}
            isSelected={selectedGame?.gameId === game.gameId}
          />
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No games found matching your search.</p>
        </div>
      )}
    </div>
  );
}