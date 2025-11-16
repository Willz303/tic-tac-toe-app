import React, { useState, useEffect } from 'react';
import Board from './components/Board';
import ThemeToggle from './components/ThemeToggle';
import { useTicTacToe } from './hooks/useTicTacToe';
import { Difficulty } from './types';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');

  const { 
    board, 
    winner, 
    isDraw,
    isPlayerTurn,
    gameOver,
    winningLine,
    handleSquareClick, 
    resetGame 
  } = useTicTacToe({ difficulty });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const getStatusMessage = () => {
    if (winner) {
      return winner === 'X' ? 'You Win! 🎉' : 'Computer Wins! 🤖';
    }
    if(isDraw) {
        return "It's a Draw! 🤝";
    }
    return isPlayerTurn ? 'Your Turn (X)' : 'Computer is Thinking...';
  };

  const DifficultyButton: React.FC<{ level: Difficulty }> = ({ level }) => {
      const isActive = difficulty === level;
      const baseClasses = "px-4 py-2 text-sm md:text-base rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed";
      const activeClasses = "bg-indigo-600 text-white shadow-md transform scale-105 focus:ring-indigo-500";
      const inactiveClasses = "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-indigo-400";
      
      return (
          <button 
              onClick={() => setDifficulty(level)}
              className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
              disabled={!isPlayerTurn && !gameOver}
          >
              {level}
          </button>
      );
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 flex flex-col items-center justify-center p-4 transition-colors duration-300 font-sans">
      <header className="absolute top-4 right-4 md:top-6 md:right-6">
        <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      </header>

      <main className="flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-indigo-500">
          Tic Tac Toe
        </h1>
        
        <div className="mb-4 flex items-center justify-center space-x-2 md:space-x-3">
            <DifficultyButton level="Easy" />
            <DifficultyButton level="Medium" />
            <DifficultyButton level="Hard" />
        </div>

        <div className="mb-4 h-8">
          <p className="text-xl md:text-2xl font-semibold transition-opacity duration-300">
            {getStatusMessage()}
          </p>
        </div>

        <Board 
            board={board} 
            onSquareClick={handleSquareClick} 
            isGameOver={gameOver}
            winningLine={winningLine}
        />
        
        <div className="mt-6 h-12">
            {gameOver && (
                <button 
                    onClick={resetGame}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-900"
                >
                    Reset Game
                </button>
            )}
        </div>
      </main>
    </div>
  );
};

export default App;
