"use client";
import Image from "next/image";
import styles from "./page.module.css";
import QuizGame from "./components/QuizGame";

export default function Home() {
  return (
    <div className={styles.container}>

      <div className={styles.content}>
        <div className={styles.hero}>
          <Image
            priority
            src="/sphere.svg"
            alt="Crypto Quiz Sphere"
            width={150}
            height={150}
          />
          <h1 className={styles.title}>🚀 Crypto Quiz Challenge</h1>
          <p className={styles.subtitle}>
            Test your knowledge of cryptocurrency, blockchain technology, and DeFi!
          </p>
        </div>

        <div className={styles.quizSection}>
          <QuizGame />
        </div>

        <div className={styles.features}>
          <h2 className={styles.featuresTitle}>Why Take Our Crypto Quiz?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎯</div>
              <h3>Test Your Knowledge</h3>
              <p>Challenge yourself with questions about Bitcoin, Ethereum, DeFi, NFTs, and more!</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Quick & Fun</h3>
              <p>5 questions in under 3 minutes. Perfect for crypto enthusiasts of all levels!</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📚</div>
              <h3>Learn & Grow</h3>
              <p>Get instant explanations for each answer to expand your crypto knowledge!</p>
            </div>
          </div>
        </div>

        <div className={styles.cta}>
          <h2>Ready to Test Your Crypto IQ?</h2>
          <p>Start the quiz to test your crypto expertise!</p>
        </div>
      </div>
    </div>
  );
}
