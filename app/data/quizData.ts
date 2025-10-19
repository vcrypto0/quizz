export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export const cryptoQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What does 'HODL' mean in crypto slang?",
    options: [
      "Hold On for Dear Life",
      "Hold On, Don't Lose",
      "Hold On, Don't Leave",
      "Hold On, Don't Liquidate"
    ],
    correctAnswer: 0,
    explanation: "HODL originated from a misspelling of 'hold' in a Bitcoin forum post and now means 'Hold On for Dear Life' - a strategy of holding crypto long-term.",
    category: "Slang & Culture"
  },
  {
    id: 2,
    question: "Which blockchain does Base use?",
    options: [
      "Ethereum",
      "Bitcoin",
      "Solana",
      "Polygon"
    ],
    correctAnswer: 0,
    explanation: "Base is Coinbase's Layer 2 solution built on top of Ethereum, offering faster and cheaper transactions.",
    category: "Blockchain Technology"
  },
  {
    id: 3,
    question: "What is the maximum supply of Bitcoin?",
    options: [
      "21 million",
      "50 million",
      "100 million",
      "Unlimited"
    ],
    correctAnswer: 0,
    explanation: "Bitcoin has a hard cap of 21 million coins, making it deflationary by design.",
    category: "Bitcoin Basics"
  },
  {
    id: 4,
    question: "What does 'DeFi' stand for?",
    options: [
      "Decentralized Finance",
      "Digital Finance",
      "Distributed Finance",
      "Decentralized Funding"
    ],
    correctAnswer: 0,
    explanation: "DeFi stands for Decentralized Finance - financial services built on blockchain without traditional intermediaries.",
    category: "DeFi"
  },
  {
    id: 5,
    question: "Which consensus mechanism does Ethereum use?",
    options: [
      "Proof of Stake",
      "Proof of Work",
      "Proof of Authority",
      "Proof of Burn"
    ],
    correctAnswer: 0,
    explanation: "Ethereum transitioned from Proof of Work to Proof of Stake in 'The Merge' upgrade in September 2022.",
    category: "Blockchain Technology"
  },
  {
    id: 6,
    question: "What is a 'smart contract'?",
    options: [
      "A contract that executes automatically when conditions are met",
      "A contract written by AI",
      "A contract that's easy to understand",
      "A contract stored in the cloud"
    ],
    correctAnswer: 0,
    explanation: "Smart contracts are self-executing contracts with terms directly written into code, running on blockchain.",
    category: "Smart Contracts"
  },
  {
    id: 7,
    question: "What does 'NFT' stand for?",
    options: [
      "Non-Fungible Token",
      "New Financial Technology",
      "Network File Transfer",
      "Next Future Technology"
    ],
    correctAnswer: 0,
    explanation: "NFT stands for Non-Fungible Token - unique digital assets that represent ownership of specific items.",
    category: "NFTs"
  },
  {
    id: 8,
    question: "Which cryptocurrency is known as 'digital silver'?",
    options: [
      "Litecoin",
      "Ethereum",
      "Bitcoin Cash",
      "Dogecoin"
    ],
    correctAnswer: 0,
    explanation: "Litecoin is often called 'digital silver' to Bitcoin's 'digital gold' due to its faster transaction times.",
    category: "Cryptocurrency Types"
  },
  {
    id: 9,
    question: "What is 'gas' in Ethereum?",
    options: [
      "The fee paid for transactions",
      "A type of cryptocurrency",
      "The energy used for mining",
      "A storage unit"
    ],
    correctAnswer: 0,
    explanation: "Gas is the fee required to conduct transactions or execute smart contracts on the Ethereum network.",
    category: "Ethereum"
  },
  {
    id: 10,
    question: "What does 'DYOR' mean?",
    options: [
      "Do Your Own Research",
      "Don't Yield On Returns",
      "Decide Your Own Risk",
      "Don't Yield On Rewards"
    ],
    correctAnswer: 0,
    explanation: "DYOR stands for 'Do Your Own Research' - a common reminder in crypto to research before investing.",
    category: "Slang & Culture"
  }
];

export const getRandomQuestions = (count: number = 5): QuizQuestion[] => {
  const shuffled = [...cryptoQuizQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
