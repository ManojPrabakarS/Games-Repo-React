import { useState } from 'react';
import { Container } from 'react-bootstrap';
import GameMenu from './components/GameMenu.jsx';
import MemoryGame from './components/MemoryGame.jsx';
import RockPaperScissors from './components/RockPaperScissors.jsx';
import BlockGame from './components/BlockGame.jsx';
import TicTacToe from './components/TicTacToe.jsx';

function App() {
  const [currentGame, setCurrentGame] = useState('menu');

  const renderGame = () => {
    switch (currentGame) {
      case 'memory':
        return <MemoryGame onBack={() => setCurrentGame('menu')} />;
      case 'rps':
        return <RockPaperScissors onBack={() => setCurrentGame('menu')} />;
      case 'blocks':
        return <BlockGame onBack={() => setCurrentGame('menu')} />;
      case 'tictactoe':
        return <TicTacToe onBack={() => setCurrentGame('menu')} />;
      default:
        return <GameMenu onSelectGame={setCurrentGame} />;
    }
  };

  return (
    <div className="min-vh-100" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container className="py-4">
        {renderGame()}
      </Container>
    </div>
  );
}

export default App;
