import { Card, Row, Col } from 'react-bootstrap';
import { Brain, Hand, Grid3x3, Square } from 'lucide-react';

function GameMenu({ onSelectGame }) {
  const games = [
    {
      id: 'memory',
      title: 'Memory Card Game',
      description: 'Match pairs of cards',
      icon: Brain,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 'rps',
      title: 'Rock Paper Scissors',
      description: 'Play against the computer',
      icon: Hand,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 'blocks',
      title: 'Block Game',
      description: 'Classic falling blocks',
      icon: Square,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      id: 'tictactoe',
      title: 'Tic-Tac-Toe',
      description: 'Three in a row wins',
      icon: Grid3x3,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ];

  return (
    <div className="text-center">
      <h1 className="display-4 fw-bold text-white mb-2">Game Collection</h1>
      <p className="lead text-white-50 mb-5">Choose your game and have fun!</p>

      <Row className="g-4">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <Col key={game.id} xs={12} sm={6} lg={3}>
              <Card
                className="h-100 border-0 shadow-lg game-card"
                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                onClick={() => onSelectGame(game.id)}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-4">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: game.gradient
                    }}
                  >
                    <Icon size={40} color="white" />
                  </div>
                  <Card.Title className="fw-bold mb-2">{game.title}</Card.Title>
                  <Card.Text className="text-muted">{game.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}

export default GameMenu;
