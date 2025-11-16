
import React from 'react';
import { BoardState } from '../types';
import Square from './Square';

interface BoardProps {
  board: BoardState;
  onSquareClick: (index: number) => void;
  isGameOver: boolean;
  winningLine: number[];
}

const Board: React.FC<BoardProps> = ({ board, onSquareClick, isGameOver, winningLine }) => {
  return (
    <div className="grid grid-cols-3 gap-2 p-2 bg-gray-300 dark:bg-gray-800 rounded-lg shadow-lg">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          disabled={isGameOver || value !== null}
          isWinning={winningLine.includes(index)}
        />
      ))}
    </div>
  );
};
export default Board;
