"use client";
import React, { useState } from 'react';
import Quiz from './Quiz';
import Results from './Results';

type GameState = 'menu' | 'playing' | 'results';

export default function QuizGame() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleQuizComplete = (score: number, total: number) => {
    setFinalScore(score);
    setTotalQuestions(total);
    setGameState('results');
  };

  const handleRestart = () => {
    setGameState('menu');
    setFinalScore(0);
    setTotalQuestions(0);
  };

  return (
    <div>
      {gameState === 'menu' && (
        <Quiz onComplete={handleQuizComplete} />
      )}
      {gameState === 'results' && (
        <Results 
          score={finalScore} 
          totalQuestions={totalQuestions} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
}
