import { useState, useEffect } from 'react';
import { useGameState } from '../lib/stores/useGameState';
import { usePlayer } from '../lib/stores/usePlayer';
import { getRandomQuestions } from '../lib/quizData';
import { useAudio } from '../lib/stores/useAudio';

export function QuizUI() {
  const { currentQuiz, setGamePhase } = useGameState();
  const { addXP } = usePlayer();
  const { playHit, playSuccess } = useAudio();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    if (currentQuiz) {
      console.log('Loading quiz:', currentQuiz);
      const quizQuestions = getRandomQuestions(currentQuiz.subject, currentQuiz.difficulty, 5);
      setQuestions(quizQuestions);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setScore(0);
      setShowResult(false);
    }
  }, [currentQuiz]);

  if (!currentQuiz || questions.length === 0) return null;

  const handleAnswer = (answerIndex: number) => {
    console.log('Answer selected:', answerIndex, 'Correct answer:', questions[currentQuestion]?.correctAnswer);
    setSelectedAnswer(answerIndex);
    
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer;
    console.log('Is correct:', isCorrect);
    
    setTimeout(() => {
      if (isCorrect) {
        setScore(score + 1);
        playSuccess();
      } else {
        playHit();
      }

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        // Quiz completed
        const finalScore = isCorrect ? score + 1 : score;
        const xpGained = finalScore * (currentQuiz.difficulty === 'easy' ? 20 : currentQuiz.difficulty === 'medium' ? 30 : 50);
        console.log('Quiz completed, final score:', finalScore, 'XP gained:', xpGained);
        addXP(xpGained);
        setShowResult(true);
      }
    }, 1500);
  };

  const exitQuiz = () => {
    setGamePhase('playing');
  };

  if (showResult) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
        color: 'white',
        zIndex: 1000
      }}>
        <div style={{
          backgroundColor: 'rgba(79, 70, 229, 0.9)',
          padding: '3rem',
          borderRadius: '16px',
          textAlign: 'center',
          maxWidth: '500px',
          border: '2px solid #4f46e5'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Quiz Complete!</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
            Score: {score}/{questions.length}
          </p>
          <p style={{ fontSize: '1rem', marginBottom: '2rem', color: '#ffd700' }}>
            XP Gained: +{score * (currentQuiz.difficulty === 'easy' ? 20 : currentQuiz.difficulty === 'medium' ? 30 : 50)}
          </p>
          <button
            onClick={exitQuiz}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              backgroundColor: '#4f46e5',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Continue Exploring
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.9)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      color: 'white',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'rgba(79, 70, 229, 0.9)',
        padding: '2rem',
        borderRadius: '16px',
        maxWidth: '600px',
        width: '90%',
        border: '2px solid #4f46e5'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>
            {currentQuiz.subject.toUpperCase()} - {currentQuiz.difficulty.toUpperCase()}
          </h2>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        {/* Question */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
            {question.question}
          </h3>
        </div>

        {/* Answers */}
        <div style={{ marginBottom: '2rem' }}>
          {question.answers.map((answer: string, index: number) => (
            <button
              key={index}
              onClick={(e) => {
                console.log('Button clicked:', index);
                e.preventDefault();
                e.stopPropagation();
                handleAnswer(index);
              }}
              disabled={selectedAnswer !== null}
              style={{
                display: 'block',
                width: '100%',
                padding: '1rem',
                marginBottom: '0.5rem',
                fontSize: '1rem',
                backgroundColor: selectedAnswer === index 
                  ? (index === question.correctAnswer ? '#22c55e' : '#ef4444')
                  : '#374151',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: selectedAnswer === null ? 'pointer' : 'default',
                textAlign: 'left' as const,
                transition: 'all 0.2s',
                userSelect: 'none' as const,
                outline: 'none'
              }}
            >
              {String.fromCharCode(65 + index)}. {answer}
            </button>
          ))}
        </div>

        {/* Score */}
        <div style={{ textAlign: 'center', opacity: 0.8 }}>
          <p>Current Score: {score}/{questions.length}</p>
        </div>
      </div>
    </div>
  );
}
