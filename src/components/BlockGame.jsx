import { useState, useEffect, useCallback } from 'react';
import { Card, Button, Badge, Row, Col } from 'react-bootstrap';
import { ArrowLeft, Play, Pause, RotateCw } from 'lucide-react';

const ROWS = 20;
const COLS = 10;
const BLOCK_SIZE = 25;

const SHAPES = [
  [[1, 1, 1, 1]],
  [[1, 1], [1, 1]],
  [[1, 1, 1], [0, 1, 0]],
  [[1, 1, 1], [1, 0, 0]],
  [[1, 1, 1], [0, 0, 1]],
  [[1, 1, 0], [0, 1, 1]],
  [[0, 1, 1], [1, 1, 0]]
];

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];

function BlockGame({ onBack }) {
  const [board, setBoard] = useState(Array(ROWS).fill().map(() => Array(COLS).fill(0)));
  const [currentPiece, setCurrentPiece] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const createNewPiece = useCallback(() => {
    const shapeIndex = Math.floor(Math.random() * SHAPES.length);
    return {
      shape: SHAPES[shapeIndex],
      color: COLORS[shapeIndex]
    };
  }, []);

  const checkCollision = useCallback((piece, pos, currentBoard) => {
    if (!piece) return true;

    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const newX = pos.x + x;
          const newY = pos.y + y;

          if (newX < 0 || newX >= COLS || newY >= ROWS) {
            return true;
          }

          if (newY >= 0 && currentBoard[newY][newX]) {
            return true;
          }
        }
      }
    }
    return false;
  }, []);

  const mergePiece = useCallback(() => {
    const newBoard = board.map(row => [...row]);

    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        if (currentPiece.shape[y][x]) {
          const boardY = position.y + y;
          const boardX = position.x + x;
          if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
            newBoard[boardY][boardX] = currentPiece.color;
          }
        }
      }
    }

    let linesCleared = 0;
    for (let y = ROWS - 1; y >= 0; y--) {
      if (newBoard[y].every(cell => cell !== 0)) {
        newBoard.splice(y, 1);
        newBoard.unshift(Array(COLS).fill(0));
        linesCleared++;
        y++;
      }
    }

    if (linesCleared > 0) {
      setScore(score + linesCleared * 100);
    }

    setBoard(newBoard);

    const newPiece = createNewPiece();
    const newPos = { x: Math.floor(COLS / 2) - 1, y: 0 };

    if (checkCollision(newPiece, newPos, newBoard)) {
      setGameOver(true);
      setIsPlaying(false);
    } else {
      setCurrentPiece(newPiece);
      setPosition(newPos);
    }
  }, [board, currentPiece, position, score, createNewPiece, checkCollision]);

  const moveDown = useCallback(() => {
    if (!currentPiece || isPaused || gameOver) return;

    const newPos = { ...position, y: position.y + 1 };

    if (checkCollision(currentPiece, newPos, board)) {
      mergePiece();
    } else {
      setPosition(newPos);
    }
  }, [currentPiece, position, board, isPaused, gameOver, checkCollision, mergePiece]);

  const moveHorizontal = useCallback((direction) => {
    if (!currentPiece || isPaused || gameOver) return;

    const newPos = { ...position, x: position.x + direction };

    if (!checkCollision(currentPiece, newPos, board)) {
      setPosition(newPos);
    }
  }, [currentPiece, position, board, isPaused, gameOver, checkCollision]);

  const rotate = useCallback(() => {
    if (!currentPiece || isPaused || gameOver) return;

    const rotated = currentPiece.shape[0].map((_, i) =>
      currentPiece.shape.map(row => row[i]).reverse()
    );

    const rotatedPiece = { ...currentPiece, shape: rotated };

    if (!checkCollision(rotatedPiece, position, board)) {
      setCurrentPiece(rotatedPiece);
    }
  }, [currentPiece, position, board, isPaused, gameOver, checkCollision]);

  const startGame = () => {
    setBoard(Array(ROWS).fill().map(() => Array(COLS).fill(0)));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setIsPlaying(true);
    const piece = createNewPiece();
    setCurrentPiece(piece);
    setPosition({ x: Math.floor(COLS / 2) - 1, y: 0 });
  };

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(moveDown, 500);
    return () => clearInterval(interval);
  }, [isPlaying, gameOver, moveDown]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isPlaying || gameOver) return;

      switch (e.key) {
        case 'ArrowLeft':
          moveHorizontal(-1);
          break;
        case 'ArrowRight':
          moveHorizontal(1);
          break;
        case 'ArrowDown':
          moveDown();
          break;
        case 'ArrowUp':
          rotate();
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, gameOver, moveHorizontal, moveDown, rotate]);

  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);

    if (currentPiece && !gameOver) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x]) {
            const boardY = position.y + y;
            const boardX = position.x + x;
            if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
              displayBoard[boardY][boardX] = currentPiece.color;
            }
          }
        }
      }
    }

    return displayBoard;
  };

  const displayBoard = renderBoard();

  return (
    <div>
      <Card className="border-0 shadow-lg">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Button variant="outline-primary" onClick={onBack}>
              <ArrowLeft size={20} className="me-2" />
              Back
            </Button>
            <h2 className="mb-0 fw-bold">Block Game</h2>
            <Badge bg="primary" className="fs-5 px-3 py-2">
              Score: {score}
            </Badge>
          </div>

          <Row>
            <Col lg={8} className="mx-auto">
              <div className="d-flex flex-column align-items-center">
                {!isPlaying ? (
                  <div className="text-center mb-4">
                    <Button variant="success" size="lg" onClick={startGame}>
                      <Play size={20} className="me-2" />
                      Start Game
                    </Button>
                    <div className="mt-3 text-muted">
                      <p className="mb-1">Controls:</p>
                      <p className="mb-0">← → to move, ↺ to rotate, ↓ to drop faster</p>
                    </div>
                  </div>
                ) : (
                  <div className="mb-3">
                    <Button
                      variant={isPaused ? 'success' : 'warning'}
                      onClick={() => setIsPaused(!isPaused)}
                      className="me-2"
                    >
                      {isPaused ? <Play size={20} /> : <Pause size={20} />}
                    </Button>
                    <Button variant="primary" onClick={rotate}>
                      <RotateCw size={20} />
                    </Button>
                  </div>
                )}

                {gameOver && (
                  <div className="alert alert-danger text-center mb-4">
                    <h4>Game Over!</h4>
                    <p className="mb-2">Final Score: {score}</p>
                    <Button variant="primary" onClick={startGame}>
                      Play Again
                    </Button>
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${COLS}, ${BLOCK_SIZE}px)`,
                    gap: '1px',
                    backgroundColor: '#333',
                    padding: '2px',
                    borderRadius: '8px',
                    opacity: isPaused ? 0.5 : 1
                  }}
                >
                  {displayBoard.map((row, y) =>
                    row.map((cell, x) => (
                      <div
                        key={`${y}-${x}`}
                        style={{
                          width: BLOCK_SIZE,
                          height: BLOCK_SIZE,
                          backgroundColor: cell || '#1a1a1a',
                          border: cell ? '1px solid rgba(255,255,255,0.1)' : 'none',
                          borderRadius: '2px'
                        }}
                      />
                    ))
                  )}
                </div>

                {isPlaying && (
                  <div className="mt-3 d-flex gap-4  d-lg-none">
                    <Button variant="secondary" className='p-3' onClick={() => moveHorizontal(-1)}>
                      ←
                    </Button>
                    <Button variant="secondary" className='p-3' onClick={rotate}>
                      ↺
                    </Button>
                    <Button variant="secondary" className='p-3' onClick={moveDown}>
                      ↓
                    </Button>
                    <Button variant="secondary" className='p-3' onClick={() => moveHorizontal(1)}>
                      →
                    </Button>
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
}

export default BlockGame;
