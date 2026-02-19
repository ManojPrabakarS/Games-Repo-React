import { useState } from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { ArrowLeft, Trophy, Users } from 'lucide-react';

function TicTacToe({ onBack }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [score, setScore] = useState({ X: 0, O: 0, draws: 0 });
  const [gameMode, setGameMode] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const getComputerMove = (currentBoard) => {
    const availableMoves = currentBoard
      .map((cell, index) => (cell === null ? index : null))
      .filter(val => val !== null);

    for (let move of availableMoves) {
      const testBoard = [...currentBoard];
      testBoard[move] = 'O';
      if (calculateWinner(testBoard)) {
        return move;
      }
    }

    for (let move of availableMoves) {
      const testBoard = [...currentBoard];
      testBoard[move] = 'X';
      if (calculateWinner(testBoard)) {
        return move;
      }
    }

    if (availableMoves.includes(4)) return 4;

    const corners = [0, 2, 6, 8].filter(i => availableMoves.includes(i));
    if (corners.length > 0) {
      return corners[Math.floor(Math.random() * corners.length)];
    }

    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  };

  const handleClick = (index) => {
    if (board[index] || calculateWinner(board) || !gameMode) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const result = calculateWinner(newBoard);
    if (result) {
      setScore({ ...score, [result.winner]: score[result.winner] + 1 });
      return;
    }

    if (newBoard.every(cell => cell !== null)) {
      setScore({ ...score, draws: score.draws + 1 });
      return;
    }

    if (gameMode === 'computer' && isXNext) {
      setTimeout(() => {
        const computerMove = getComputerMove(newBoard);
        const computerBoard = [...newBoard];
        computerBoard[computerMove] = 'O';
        setBoard(computerBoard);

        const computerResult = calculateWinner(computerBoard);
        if (computerResult) {
          setScore({ ...score, [computerResult.winner]: score[computerResult.winner] + 1 });
        } else if (computerBoard.every(cell => cell !== null)) {
          setScore({ ...score, draws: score.draws + 1 });
        }
      }, 500);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const resetScore = () => {
    setScore({ X: 0, O: 0, draws: 0 });
    resetGame();
  };

  const selectMode = (mode) => {
    setGameMode(mode);
    resetScore();
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(cell => cell !== null);

  if (!gameMode) {
    return (
      <div>
        <Card className="border-0 shadow-lg">
          <Card.Body className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <Button variant="outline-primary" onClick={onBack}>
                <ArrowLeft size={20} className="me-2" />
                Back
              </Button>
              <h2 className="mb-0 fw-bold">Tic-Tac-Toe</h2>
              <div style={{ width: '80px' }}></div>
            </div>

            <div className="text-center">
              <h3 className="mb-4">Choose Game Mode</h3>
              <Row className="g-3">
                <Col xs={12} md={6}>
                  <Card
                    className="h-100 border-2 shadow game-mode-card"
                    style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                    onClick={() => selectMode('computer')}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <Card.Body className="text-center p-5">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                        }}
                      >
                        <Users size={40} color="white" />
                      </div>
                      <h4>vs Computer</h4>
                      <p className="text-muted mb-0">Play against AI</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs={12} md={6}>
                  <Card
                    className="h-100 border-2 shadow game-mode-card"
                    style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                    onClick={() => selectMode('multiplayer')}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <Card.Body className="text-center p-5">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
                        }}
                      >
                        <Users size={40} color="white" />
                      </div>
                      <h4>2 Players</h4>
                      <p className="text-muted mb-0">Play with a friend</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </div>
          </Card.Body>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Card className="border-0 shadow-lg">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Button variant="outline-primary" onClick={() => setGameMode(null)}>
              <ArrowLeft size={20} className="me-2" />
              Back
            </Button>
            <h2 className="mb-0 fw-bold">Tic-Tac-Toe</h2>
            <Button variant="outline-secondary" onClick={resetScore}>
              Reset
            </Button>
          </div>

          <Row className="mb-4">
            <Col xs={4} className="text-center">
              <Badge bg="primary" className="fs-5 px-3 py-2 w-100">
                X: {score.X}
              </Badge>
            </Col>
            <Col xs={4} className="text-center">
              <Badge bg="secondary" className="fs-5 px-3 py-2 w-100">
                Draws: {score.draws}
              </Badge>
            </Col>
            <Col xs={4} className="text-center">
              <Badge bg="danger" className="fs-5 px-3 py-2 w-100">
                O: {score.O}
              </Badge>
            </Col>
          </Row>

          {(winner || isDraw) && (
            <div className={`alert alert-${winner ? 'success' : 'warning'} text-center mb-4`}>
              {winner && (
                <>
                  <Trophy size={30} className="mb-2" />
                  <h4>{winner.winner} Wins!</h4>
                </>
              )}
              {isDraw && <h4>It's a Draw!</h4>}
              <Button variant={winner ? 'success' : 'warning'} onClick={resetGame} className="mt-2">
                Play Again
              </Button>
            </div>
          )}

          {!winner && !isDraw && (
            <div className="text-center mb-3">
              <Badge bg="info" className="fs-5 px-4 py-2">
                Current Turn: {isXNext ? 'X' : 'O'}
              </Badge>
            </div>
          )}

          <Row className="justify-content-center">
            <Col xs={12} sm={10} md={8} lg={6}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '10px',
                  aspectRatio: '1',
                  maxWidth: '400px',
                  margin: '0 auto'
                }}
              >
                {board.map((cell, index) => {
                  const isWinningCell = winner && winner.line.includes(index);
                  return (
                    <button
                      key={index}
                      onClick={() => handleClick(index)}
                      style={{
                        width: '100%',
                        height: '100%',
                        fontSize: '3rem',
                        fontWeight: 'bold',
                        border: '2px solid #dee2e6',
                        borderRadius: '10px',
                        backgroundColor: isWinningCell ? '#d4edda' : 'white',
                        cursor: cell || winner ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                        color: cell === 'X' ? '#0d6efd' : '#dc3545',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => {
                        if (!cell && !winner) {
                          e.currentTarget.style.backgroundColor = '#f8f9fa';
                          e.currentTarget.style.transform = 'scale(1.05)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isWinningCell) {
                          e.currentTarget.style.backgroundColor = 'white';
                        }
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      {cell}
                    </button>
                  );
                })}
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
}

export default TicTacToe;
