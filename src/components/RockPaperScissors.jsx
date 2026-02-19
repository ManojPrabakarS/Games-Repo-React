import { useState } from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { ArrowLeft } from 'lucide-react';

const choices = [
  { id: 'rock', emoji: '🪨', name: 'Rock' },
  { id: 'paper', emoji: '📄', name: 'Paper' },
  { id: 'scissors', emoji: '✂️', name: 'Scissors' }
];

function RockPaperScissors({ onBack }) {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });

  const determineWinner = (player, computer) => {
    if (player === computer) return 'draw';
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return 'player';
    }
    return 'computer';
  };

  const handleChoice = (choice) => {
    const computerChoiceId = choices[Math.floor(Math.random() * choices.length)].id;
    setPlayerChoice(choice);
    setComputerChoice(computerChoiceId);

    const winner = determineWinner(choice, computerChoiceId);
    setResult(winner);

    if (winner === 'player') {
      setScore({ ...score, player: score.player + 1 });
    } else if (winner === 'computer') {
      setScore({ ...score, computer: score.computer + 1 });
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setScore({ player: 0, computer: 0 });
  };

  const getResultMessage = () => {
    if (!result) return '';
    if (result === 'draw') return "It's a Draw!";
    if (result === 'player') return 'You Win!';
    return 'Computer Wins!';
  };

  const getResultColor = () => {
    if (!result) return '';
    if (result === 'draw') return 'warning';
    if (result === 'player') return 'success';
    return 'danger';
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
            <h2 className="mb-0 fw-bold">Rock Paper Scissors</h2>
            <Button variant="outline-secondary" onClick={resetGame}>
              Reset Score
            </Button>
          </div>

          <Row className="mb-4">
            <Col className="text-center">
              <Badge bg="primary" className="fs-4 px-4 py-3">
                You: {score.player}
              </Badge>
            </Col>
            <Col className="text-center">
              <Badge bg="secondary" className="fs-4 px-4 py-3">
                Computer: {score.computer}
              </Badge>
            </Col>
          </Row>

          {result && (
            <div className={`alert alert-${getResultColor()} text-center mb-4`}>
              <h3 className="mb-3">{getResultMessage()}</h3>
              <div className="d-flex justify-content-center align-items-center gap-4">
                <div>
                  <div className="fs-1 mb-2">
                    {choices.find(c => c.id === playerChoice)?.emoji}
                  </div>
                  <div className="fw-bold">You</div>
                </div>
                <div className="fs-2">VS</div>
                <div>
                  <div className="fs-1 mb-2">
                    {choices.find(c => c.id === computerChoice)?.emoji}
                  </div>
                  <div className="fw-bold">Computer</div>
                </div>
              </div>
            </div>
          )}

          <h4 className="text-center mb-3">Choose your weapon:</h4>
          <Row className="g-3">
            {choices.map((choice) => (
              <Col key={choice.id} xs={12} sm={4}>
                <Card
                  className="h-100 border-2 shadow game-choice"
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    borderColor: playerChoice === choice.id ? '#0d6efd' : '#dee2e6'
                  }}
                  onClick={() => handleChoice(choice.id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.borderColor = '#0d6efd';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    if (playerChoice !== choice.id) {
                      e.currentTarget.style.borderColor = '#dee2e6';
                    }
                  }}
                >
                  <Card.Body className="text-center p-4">
                    <div className="fs-1 mb-3">{choice.emoji}</div>
                    <h5 className="mb-0">{choice.name}</h5>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
}

export default RockPaperScissors;
