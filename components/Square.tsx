
import React from 'react';
import { Player } from '../types';

interface SquareProps {
  value: Player;
  onClick: () => void;
  disabled: boolean;
  isWinning: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, disabled, isWinning }) => {
    const textClass = value === 'X' ? 'text-blue-500' : 'text-yellow-400';
    const cursorClass = disabled ? 'cursor-not-allowed' : 'cursor-pointer';
    const winningClass = isWinning ? 'bg-green-200 dark:bg-green-700 scale-105' : 'bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600';

    return (
        <button
            className={`w-24 h-24 md:w-28 md:h-28 flex items-center justify-center text-5xl md:text-6xl font-extrabold rounded-lg shadow-md transition-all duration-200 ${cursorClass} ${winningClass}`}
            onClick={onClick}
            disabled={disabled}
        >
            <span className={`transform transition-transform duration-300 ${value ? 'scale-100' : 'scale-0'} ${textClass}`}>
              {value}
            </span>
        </button>
    );
};

export default Square;
