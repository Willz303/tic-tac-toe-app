import { useState, useEffect, useCallback } from 'react';
import { BoardState, Player, Difficulty } from '../types';

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],           // diagonals
];

const checkWinner = (board: BoardState): { winner: Player; line: number[] } | 'Draw' | null => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(square => square !== null)) {
    return 'Draw';
  }
  return null;
};

// --- AI Logic Helpers ---

const evaluateBoard = (board: BoardState): number => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] === 'O' ? 10 : -10;
    }
  }
  return 0;
};

const minimax = (board: BoardState, depth: number, isMaximizing: boolean): number => {
  const score = evaluateBoard(board);
  if (score === 10) return score - depth;
  if (score === -10) return score + depth;
  if (!board.includes(null)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        best = Math.max(best, minimax([...board], depth + 1, false));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        best = Math.min(best, minimax([...board], depth + 1, true));
        board[i] = null;
      }
    }
    return best;
  }
};

const findBestMove = (board: BoardState): number => {
  let bestVal = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = 'O';
      const moveVal = minimax([...board], 0, false);
      board[i] = null;
      if (moveVal > bestVal) {
        bestVal = moveVal;
        move = i;
      }
    }
  }
  return move;
};


const findMediumMove = (board: BoardState, emptySquares: number[]): number => {
    // 1. Win if possible
    for (const i of emptySquares) {
        const boardCopy = [...board];
        boardCopy[i] = 'O';
        if (evaluateBoard(boardCopy) === 10) return i;
    }
    // 2. Block opponent's win
    for (const i of emptySquares) {
        const boardCopy = [...board];
        boardCopy[i] = 'X';
        if (evaluateBoard(boardCopy) === -10) return i;
    }
    // 3. Take the center
    if (emptySquares.includes(4)) return 4;
    // 4. Take a corner
    const corners = [0, 2, 6, 8].filter(c => emptySquares.includes(c));
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
    // 5. Take any remaining square
    return emptySquares[Math.floor(Math.random() * emptySquares.length)];
};


export const useTicTacToe = ({ difficulty }: { difficulty: Difficulty }) => {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [winningLine, setWinningLine] = useState<number[]>([]);

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameOver(false);
    setWinner(null);
    setIsDraw(false);
    setWinningLine([]);
  }, []);
  
  useEffect(() => {
    resetGame();
  }, [difficulty, resetGame]);

  const makeMove = (index: number, player: 'X' | 'O') => {
    if (gameOver || board[index] || index === -1) return false;
    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);
    return true;
  };

  const handleSquareClick = (index: number) => {
    if (!isPlayerTurn || !makeMove(index, 'X')) return;
    setIsPlayerTurn(false);
  };
  
  const computerMove = useCallback(() => {
    const emptySquares = board
      .map((square, index) => (square === null ? index : null))
      .filter((val): val is number => val !== null);
    
    if (emptySquares.length === 0 || gameOver) return;

    let move: number;

    switch (difficulty) {
        case 'Hard':
            move = findBestMove(board);
            break;
        case 'Medium':
            move = findMediumMove(board, emptySquares);
            break;
        case 'Easy':
        default:
            move = emptySquares[Math.floor(Math.random() * emptySquares.length)];
            break;
    }
    
    setTimeout(() => {
      makeMove(move, 'O');
      setIsPlayerTurn(true);
    }, 600);
  }, [board, gameOver, difficulty]);

  useEffect(() => {
    const gameResult = checkWinner(board);
    if (gameResult) {
        setGameOver(true);
        if (gameResult === 'Draw') {
            setIsDraw(true);
        } else {
            setWinner(gameResult.winner);
            setWinningLine(gameResult.line);
        }
    } else if (!isPlayerTurn) {
        computerMove();
    }
  }, [board, isPlayerTurn, computerMove]);

  return {
    board,
    winner,
    isDraw,
    isPlayerTurn,
    gameOver,
    winningLine,
    handleSquareClick,
    resetGame,
  };
};
