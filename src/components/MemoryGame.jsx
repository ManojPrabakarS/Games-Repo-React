import { useState, useEffect } from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { ArrowLeft, Trophy, Clock } from 'lucide-react';

const emojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎻'];

function MemoryGame({ onBack }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameWon(false);
  };

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;

      if (cards[first].emoji === cards[second].emoji) {
        setMatched([...matched, first, second]);
        setFlipped([]);

        if (matched.length + 2 === cards.length) {
          setGameWon(true);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div>
      <Card className="border-0 shadow-lg">
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <Button variant="outline-primary" onClick={onBack}>
              <ArrowLeft size={20} className="me-2" />
              Back
            </Button>
            <h2 className="mb-0 fw-bold">Memory Game</h2>
            <Badge bg="primary" className="fs-5 px-3 py-2">
              <Clock size={18} className="me-2" />
              {moves} moves
            </Badge>
          </div>

          {gameWon && (
            <div className="alert alert-success text-center mb-4">
              <Trophy size={30} className="mb-2" />
              <h4>Congratulations! You won in {moves} moves!</h4>
              <Button variant="success" onClick={initializeGame} className="mt-2">
                Play Again
              </Button>
            </div>
          )}

          <Row className="g-3">
            {cards.map((card, index) => {
              const isFlipped = flipped.includes(index) || matched.includes(index);
              return (
                <Col key={card.id} xs={3}>
                  <div
                    className="memory-card"
                    style={{
                      aspectRatio: '1',
                      cursor: 'pointer',
                      perspective: '1000px'
                    }}
                    onClick={() => handleCardClick(index)}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        transition: 'transform 0.6s',
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)'
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          borderRadius: '10px',
                          fontSize: '2rem',
                          fontWeight: 'bold',
                          color: 'white'
                        }}
                      >
                        ?
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'white',
                          borderRadius: '10px',
                          fontSize: '2.5rem',
                          border: '2px solid #667eea'
                        }}
                      >
                        {card.emoji}
                      </div>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
}

export default MemoryGame;
