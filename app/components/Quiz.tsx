"use client";
import React, { useState, useEffect } from 'react';
import { QuizQuestion, getRandomQuestions } from '../data/quizData';
import styles from './Quiz.module.css';

interface QuizProps {
  onComplete: (score: number, totalQuestions: number) => void;
}

export default function Quiz({ onComplete }: QuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    if (quizStarted) {
      setQuestions(getRandomQuestions(5));
    }
  }, [quizStarted]);

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quizStarted) {
      handleNextQuestion();
    }
  }, [timeLeft, quizStarted]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      onComplete(score, questions.length);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(30);
  };

  if (!quizStarted) {
    return (
      <div className={styles.quizContainer}>
        <div className={styles.startScreen}>
          <h1 className={styles.title}>🚀 Crypto Quiz Challenge</h1>
          <p className={styles.description}>
            Test your knowledge of cryptocurrency, blockchain technology, and DeFi!
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⏱️</span>
              <span>30 seconds per question</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📊</span>
              <span>5 random questions</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🎯</span>
              <span>Instant feedback</span>
            </div>
          </div>
          <button className={styles.startButton} onClick={startQuiz}>
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className={styles.loading}>Loading questions...</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className={styles.quizContainer}>
      <div className={styles.header}>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={styles.stats}>
          <span className={styles.questionNumber}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className={styles.timer}>
            ⏱️ {timeLeft}s
          </span>
        </div>
      </div>

      <div className={styles.questionContainer}>
        <div className={styles.category}>
          {currentQuestion.category}
        </div>
        <h2 className={styles.question}>
          {currentQuestion.question}
        </h2>
        
        <div className={styles.options}>
          {currentQuestion.options.map((option, index) => {
            let optionClass = styles.option;
            
            if (selectedAnswer !== null) {
              if (index === currentQuestion.correctAnswer) {
                optionClass += ` ${styles.correct}`;
              } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                optionClass += ` ${styles.incorrect}`;
              }
            }
            
            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
              >
                <span className={styles.optionLetter}>
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={styles.explanation}>
            <h3>💡 Explanation</h3>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

        {showExplanation && (
          <button 
            className={styles.nextButton} 
            onClick={handleNextQuestion}
          >
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  );
}
