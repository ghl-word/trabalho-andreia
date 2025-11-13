import React, { useState } from 'react';
import ChoiceCard from './components/ChoiceCard';
import MensagemFinal from './MensagemFinal';

const choices = [
  { id: 'rock', label: 'Pedra', emoji: '✊' },
  { id: 'paper', label: 'Papel', emoji: '✋' },
  { id: 'scissors', label: 'Tesoura', emoji: '✌️' }
];

function randomChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function getResult(player, computer) {
  if (!player || !computer) return '';
  if (player.id === computer.id) return 'Empate';
  if (
    (player.id === 'rock' && computer.id === 'scissors') ||
    (player.id === 'paper' && computer.id === 'rock') ||
    (player.id === 'scissors' && computer.id === 'paper')
  ) {
    return 'Vitória';
  }
  return 'Derrota';
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [resultado, setResultado] = useState('');
  const [showModal, setShowModal] = useState(false);

  function handlePick(choice) {
    const player = choice;
    const computer = randomChoice();
    setPlayerChoice(player);
    setComputerChoice(computer);

    const res = getResult(player, computer);
    setResultado(res);

    if (res === 'Derrota') {
      setShowModal(true);
    }
  }

  function resetRound() {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResultado('');
    setShowModal(false);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Pedra, Papel e Tesoura</h1>
        <p>Escolha sua jogada:</p>
      </header>

      <main className="main">
        <section className="choices">
          {choices.map(c => (
            <div key={c.id} onClick={() => handlePick(c)} style={{cursor:'pointer'}}>
              <ChoiceCard titulo={c.label} emoji={c.emoji} />
            </div>
          ))}
        </section>

        <section className="result">
          <h3>Resultado</h3>
          <div className="result-cards">
            <div>
              <strong>Você:</strong>
              <div className="choice-card small">
                <div className="emoji" aria-hidden>{playerChoice ? playerChoice.emoji : '–'}</div>
                <div className="title">{playerChoice ? playerChoice.label : '—'}</div>
              </div>
            </div>

            <div>
              <strong>Computador:</strong>
              <div className="choice-card small">
                <div className="emoji" aria-hidden>{computerChoice ? computerChoice.emoji : '–'}</div>
                <div className="title">{computerChoice ? computerChoice.label : '—'}</div>
              </div>
            </div>
          </div>

          <p className="message">Mensagem: {resultado || '-'}</p>

          <div className="controls">
            <button className="reset" onClick={resetRound}>Resetar</button>
            <button className="random" onClick={() => handlePick(randomChoice())}>Aleatório</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <small>Feito por Gabriel Libmann</small>
      </footer>

      <MensagemFinal
  texto="Você perdeu esta rodada :("
  visible={showModal}
  onClose={() => setShowModal(false)}
  onRetry={resetRound}
/>

    </div>
  );
}
