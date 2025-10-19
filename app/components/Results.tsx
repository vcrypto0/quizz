"use client";
import React from 'react';
import styles from './Results.module.css';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function Results({ score, totalQuestions, onRestart }: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (percentage >= 80) return {
      title: "🎉 Crypto Expert!",
      message: "You're a true crypto connoisseur! Your knowledge is impressive.",
      color: "#10B981"
    };
    if (percentage >= 60) return {
      title: "🚀 Crypto Enthusiast!",
      message: "Great job! You have solid crypto knowledge. Keep learning!",
      color: "#3B82F6"
    };
    if (percentage >= 40) return {
      title: "📚 Crypto Learner!",
      message: "Not bad! You're on the right track. Study more to improve!",
      color: "#F59E0B"
    };
    return {
      title: "🌱 Crypto Beginner!",
      message: "Don't worry! Everyone starts somewhere. Keep exploring crypto!",
      color: "#EF4444"
    };
  };

  const scoreInfo = getScoreMessage();

  return (
    <div className={styles.resultsContainer}>
      <div className={styles.resultsCard}>
        <div className={styles.scoreCircle} style={{ borderColor: scoreInfo.color }}>
          <div className={styles.scoreNumber} style={{ color: scoreInfo.color }}>
            {percentage}%
          </div>
          <div className={styles.scoreText}>
            {score}/{totalQuestions}
          </div>
        </div>

        <h1 className={styles.title} style={{ color: scoreInfo.color }}>
          {scoreInfo.title}
        </h1>
        
        <p className={styles.message}>
          {scoreInfo.message}
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNumber}>{score}</div>
            <div className={styles.statLabel}>Correct</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>{totalQuestions - score}</div>
            <div className={styles.statLabel}>Incorrect</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>{percentage}%</div>
            <div className={styles.statLabel}>Accuracy</div>
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.restartButton} onClick={onRestart}>
            🔄 Take Another Quiz
          </button>
        </div>

        <div className={styles.shareSection}>
          <h3>🎯 Share Your Score</h3>
          <p>Challenge your friends to beat your score!</p>
          <div className={styles.shareButtons}>
            <button 
              className={styles.shareButton}
              onClick={() => {
                const text = `I scored ${percentage}% on the Crypto Quiz! Can you beat my score? 🚀`;
                navigator.clipboard.writeText(text);
                alert('Score copied to clipboard!');
              }}
            >
              📋 Copy Score
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
