import { useState, useCallback } from 'react';
import { GameState } from './types';
import { generateQuestions, getAnimal, getArticle, getFoodEmoji } from './data';
import {
  playCorrectSound,
  playIncorrectSound,
  playClickSound,
  playBusSound,
  playStartSound,
  playVictorySound,
  playFoodSound,
  setMuted,
} from './sounds';
import cutawayImg from './assets/cutaway.svg';
import carImg from './assets/car.svg';

const TOTAL_QUESTIONS = 10;

function App() {
  const [gameState, setGameState] = useState<GameState>({
    phase: 'start',
    currentQuestionIndex: 0,
    questions: [],
    score: 0,
    lastAnswerCorrect: null,
    showFood: false,
  });

  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      setMuted(newMuted);
      return newMuted;
    });
  }, []);

  const startGame = useCallback(() => {
    playStartSound();
    setGameState({
      phase: 'playing',
      currentQuestionIndex: 0,
      questions: generateQuestions(TOTAL_QUESTIONS),
      score: 0,
      lastAnswerCorrect: null,
      showFood: false,
    });
  }, []);

  const handleAnswer = useCallback((answer: boolean) => {
    playClickSound();
    const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    if (isCorrect) {
      playCorrectSound();
      setTimeout(() => playFoodSound(), 300);
    } else {
      playIncorrectSound();
    }

    setGameState((prev) => ({
      ...prev,
      phase: 'feedback',
      score: isCorrect ? prev.score + 1 : prev.score,
      lastAnswerCorrect: isCorrect,
      showFood: isCorrect,
    }));
  }, [gameState.questions, gameState.currentQuestionIndex]);

  const nextQuestion = useCallback(() => {
    playClickSound();
    const nextIndex = gameState.currentQuestionIndex + 1;

    if (nextIndex >= TOTAL_QUESTIONS) {
      playVictorySound();
      setGameState((prev) => ({
        ...prev,
        phase: 'end',
        showFood: false,
      }));
    } else {
      playBusSound();
      setGameState((prev) => ({
        ...prev,
        phase: 'transitioning',
        showFood: false,
      }));

      setTimeout(() => {
        setGameState((prev) => ({
          ...prev,
          phase: 'playing',
          currentQuestionIndex: nextIndex,
          lastAnswerCorrect: null,
        }));
      }, 3000);
    }
  }, [gameState.currentQuestionIndex]);

  const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
  const shownAnimal = currentQuestion ? getAnimal(currentQuestion.shownAnimal) : null;
  const askedAnimal = currentQuestion ? getAnimal(currentQuestion.askedAnimal) : null;

  // Mute button component
  const MuteButton = () => (
    <button className="mute-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
      {isMuted ? '🔇' : '🔊'}
    </button>
  );

  // Start screen
  if (gameState.phase === 'start') {
    return (
      <div className="game-container start-screen">
        <MuteButton />
        <div className="safari-title">
          <h1>Safari Yes/No Game</h1>
          <div className="title-animals">
            🦁 🐘 🦒 🦓 🦛
          </div>
        </div>
        <p className="intro-text">
          Join the safari adventure! Look at the animals and answer Yes or No to the questions.
          Can you get all 10 stars?
        </p>
        <button className="start-button" onClick={startGame}>
          Start Safari! 🚌
        </button>
      </div>
    );
  }

  // End screen
  if (gameState.phase === 'end') {
    const getMessage = () => {
      if (gameState.score === 10) return "Perfect! You're a Safari Expert! 🏆";
      if (gameState.score >= 8) return "Amazing! Almost perfect! 🌟";
      if (gameState.score >= 6) return "Great job! Keep learning! 👍";
      if (gameState.score >= 4) return "Good try! Practice more! 💪";
      return "Keep trying! You'll get better! 🌈";
    };

    return (
      <div className="game-container end-screen">
        <MuteButton />
        <h1>Safari Complete!</h1>
        <div className="final-score">
          <div className="stars-display">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={`star ${i < gameState.score ? 'earned' : 'empty'}`}>
                {i < gameState.score ? '⭐' : '☆'}
              </span>
            ))}
          </div>
          <p className="score-text">{gameState.score} out of 10 stars!</p>
        </div>
        <p className="end-message">{getMessage()}</p>
        <div className="end-animals">
          🦁 🐘 🦒 🐆 🦓 🦛 🦏 🐊 🦍 🦩
        </div>
        <button className="start-button" onClick={startGame}>
          Play Again! 🔄
        </button>
      </div>
    );
  }

  // Game screen (playing, feedback, transitioning)
  return (
    <div className="game-container">
      <MuteButton />
      {/* Score display */}
      <div className="score-bar">
        <div className="stars">
          {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
            <span key={i} className={`star ${i < gameState.score ? 'earned' : ''}`}>
              {i < gameState.score ? '⭐' : '☆'}
            </span>
          ))}
        </div>
        <div className="progress">
          Question {gameState.currentQuestionIndex + 1} of {TOTAL_QUESTIONS}
        </div>
      </div>

      {/* Cutaway scene during transition */}
      {gameState.phase === 'transitioning' && (
        <div className="cutaway-scene">
          <img src={cutawayImg} alt="Safari landscape" className="cutaway-background" />
          <img src={carImg} alt="Safari car" className="safari-car" />
        </div>
      )}

      {/* Safari scene */}
      {gameState.phase !== 'transitioning' && (
        <div className="safari-scene">
          {/* Sky and landscape */}
          <div className="sky">
            <div className="sun">☀️</div>
            <div className="clouds">
              <span className="cloud cloud1">☁️</span>
              <span className="cloud cloud2">☁️</span>
            </div>
          </div>

          <div className="landscape">
            <div className="trees">
              <span className="tree">🌴</span>
              <span className="tree">🌳</span>
              <span className="tree">🌴</span>
            </div>
            <div className="grass"></div>
          </div>

          {/* Animal display area */}
          <div className="animal-area">
            {shownAnimal && (
              <div className={`animal ${gameState.phase === 'feedback' && gameState.lastAnswerCorrect ? 'happy' : ''}`}>
                <img src={shownAnimal.image} alt={shownAnimal.name} className="animal-image" />
                {gameState.showFood && (
                  <div className="food-animation">
                    <span className="food">{getFoodEmoji(shownAnimal.isCarnivore)}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Question bubble */}
          {askedAnimal && gameState.phase === 'playing' && (
            <div className="speech-bubble question-bubble">
              <p>Is this {getArticle(askedAnimal.name)} {askedAnimal.name}?</p>
            </div>
          )}

          {/* Feedback bubble */}
          {gameState.phase === 'feedback' && shownAnimal && askedAnimal && (
            <div className={`speech-bubble feedback-bubble ${gameState.lastAnswerCorrect ? 'correct' : 'incorrect'}`}>
              {gameState.lastAnswerCorrect ? (
                currentQuestion.correctAnswer ? (
                  <p>Yes! That's {getArticle(shownAnimal.name)} {shownAnimal.name}! 🎉</p>
                ) : (
                  <p>Correct! No, that's {getArticle(shownAnimal.name)} {shownAnimal.name}! 🎉</p>
                )
              ) : (
                currentQuestion.correctAnswer ? (
                  <p>Oops! That IS {getArticle(shownAnimal.name)} {shownAnimal.name}! 🤔</p>
                ) : (
                  <p>Oops! That's actually {getArticle(shownAnimal.name)} {shownAnimal.name}! 🤔</p>
                )
              )}
            </div>
          )}

        </div>
      )}

      {/* Answer buttons */}
      <div className="answer-buttons">
        {gameState.phase === 'playing' && (
          <>
            <button
              className="answer-btn yes-btn"
              onClick={() => handleAnswer(true)}
            >
              Yes! ✓
            </button>
            <button
              className="answer-btn no-btn"
              onClick={() => handleAnswer(false)}
            >
              No! ✗
            </button>
          </>
        )}
        {gameState.phase === 'feedback' && (
          <button className="next-btn" onClick={nextQuestion}>
            Next Stop! 🚌
          </button>
        )}
        {gameState.phase === 'transitioning' && (
          <div className="transitioning-text">
            🚌 Driving to next stop...
          </div>
        )}
      </div>

      {/* Celebration overlay */}
      {gameState.phase === 'feedback' && gameState.lastAnswerCorrect && (
        <div className="celebration">
          <span className="confetti">🎊</span>
          <span className="confetti">🎉</span>
          <span className="confetti">⭐</span>
          <span className="confetti">✨</span>
          <span className="confetti">🎊</span>
        </div>
      )}
    </div>
  );
}

export default App;
