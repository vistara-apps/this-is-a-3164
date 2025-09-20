import React from 'react';
import { Check } from 'lucide-react';

export function GameCard({ game, onSelect, isSelected, variant = 'default' }) {
  const isPremium = variant === 'premium';

  return (
    <div
      onClick={onSelect}
      className={`relative card cursor-pointer transition-all duration-150 hover:scale-105 hover:shadow-lg ${
        isSelected ? 'ring-2 ring-primary border-primary' : ''
      } ${isPremium ? 'border-accent' : ''}`}
    >
      {/* Game Image */}
      <div className="w-full h-32 bg-gray-700 rounded-md mb-4 overflow-hidden">
        <img
          src={game.image || `https://via.placeholder.com/300x180/333/666?text=${encodeURIComponent(game.title)}`}
          alt={game.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Game Info */}
      <div className="space-y-2">
        <h4 className="font-semibold text-text truncate">{game.title}</h4>
        <p className="text-sm text-gray-400">{game.genre}</p>
        
        {/* Requirements Preview */}
        <div className="text-xs text-gray-500 space-y-1">
          <div>Min: {game.minGpu}</div>
          <div>Rec: {game.recGpu}</div>
        </div>
      </div>

      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Premium Badge */}
      {isPremium && (
        <div className="absolute top-2 left-2 px-2 py-1 bg-accent text-black text-xs font-bold rounded">
          PREMIUM
        </div>
      )}
    </div>
  );
}