interface Question {
  question: string;
  answers: string[];
  correctAnswer: number;
}

interface QuizData {
  [subject: string]: {
    [difficulty: string]: Question[];
  };
}

const quizData: QuizData = {
  math: {
    easy: [
      {
        question: "What is 7 + 5?",
        answers: ["11", "12", "13", "14"],
        correctAnswer: 1
      },
      {
        question: "What is 9 × 3?",
        answers: ["24", "27", "30", "33"],
        correctAnswer: 1
      },
      {
        question: "What is 15 - 8?",
        answers: ["6", "7", "8", "9"],
        correctAnswer: 1
      },
      {
        question: "What is 36 ÷ 6?",
        answers: ["5", "6", "7", "8"],
        correctAnswer: 1
      },
      {
        question: "What is 4²?",
        answers: ["8", "12", "16", "20"],
        correctAnswer: 2
      }
    ],
    medium: [
      {
        question: "What is the square root of 144?",
        answers: ["10", "12", "14", "16"],
        correctAnswer: 1
      },
      {
        question: "If x + 5 = 12, what is x?",
        answers: ["5", "6", "7", "8"],
        correctAnswer: 2
      },
      {
        question: "What is 25% of 80?",
        answers: ["15", "20", "25", "30"],
        correctAnswer: 1
      },
      {
        question: "What is the area of a rectangle with length 8 and width 5?",
        answers: ["30", "35", "40", "45"],
        correctAnswer: 2
      },
      {
        question: "What is 3³?",
        answers: ["9", "18", "27", "36"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        question: "What is the derivative of x²?",
        answers: ["x", "2x", "x²", "2"],
        correctAnswer: 1
      },
      {
        question: "What is the value of π (pi) to 3 decimal places?",
        answers: ["3.141", "3.142", "3.143", "3.144"],
        correctAnswer: 1
      },
      {
        question: "If sin θ = 0.5, what is θ in degrees?",
        answers: ["30°", "45°", "60°", "90°"],
        correctAnswer: 0
      },
      {
        question: "What is the integral of 2x?",
        answers: ["x²", "x² + C", "2", "2x²"],
        correctAnswer: 1
      },
      {
        question: "What is log₁₀(1000)?",
        answers: ["2", "3", "4", "10"],
        correctAnswer: 1
      }
    ]
  },
  science: {
    easy: [
      {
        question: "What is the chemical symbol for water?",
        answers: ["H2O", "CO2", "O2", "H2"],
        correctAnswer: 0
      },
      {
        question: "How many planets are in our solar system?",
        answers: ["7", "8", "9", "10"],
        correctAnswer: 1
      },
      {
        question: "What gas do plants absorb from the atmosphere?",
        answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctAnswer: 2
      },
      {
        question: "What is the center of an atom called?",
        answers: ["Electron", "Proton", "Neutron", "Nucleus"],
        correctAnswer: 3
      },
      {
        question: "What is the hardest natural substance on Earth?",
        answers: ["Gold", "Iron", "Diamond", "Quartz"],
        correctAnswer: 2
      }
    ],
    medium: [
      {
        question: "What is the speed of light in vacuum?",
        answers: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
        correctAnswer: 0
      },
      {
        question: "What is the pH of pure water?",
        answers: ["6", "7", "8", "9"],
        correctAnswer: 1
      },
      {
        question: "What is the most abundant gas in Earth's atmosphere?",
        answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        correctAnswer: 2
      },
      {
        question: "What is the chemical symbol for gold?",
        answers: ["Go", "Gd", "Au", "Ag"],
        correctAnswer: 2
      },
      {
        question: "How many chambers does a human heart have?",
        answers: ["2", "3", "4", "5"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        question: "What is Avogadro's number approximately?",
        answers: ["6.02 × 10²³", "3.14 × 10²³", "1.60 × 10⁻¹⁹", "9.81 × 10²"],
        correctAnswer: 0
      },
      {
        question: "What particle mediates the electromagnetic force?",
        answers: ["Proton", "Neutron", "Photon", "Electron"],
        correctAnswer: 2
      },
      {
        question: "What is the molecular formula for glucose?",
        answers: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "C₂H₆O", "CH₄"],
        correctAnswer: 0
      },
      {
        question: "What is the half-life of Carbon-14?",
        answers: ["5,730 years", "1,600 years", "10,000 years", "25,000 years"],
        correctAnswer: 0
      },
      {
        question: "What is the first law of thermodynamics?",
        answers: ["Energy cannot be created or destroyed", "Entropy always increases", "F = ma", "E = mc²"],
        correctAnswer: 0
      }
    ]
  },
  history: {
    easy: [
      {
        question: "In which year did World War II end?",
        answers: ["1944", "1945", "1946", "1947"],
        correctAnswer: 1
      },
      {
        question: "Who was the first President of the United States?",
        answers: ["Thomas Jefferson", "John Adams", "Benjamin Franklin", "George Washington"],
        correctAnswer: 3
      },
      {
        question: "Which ancient wonder of the world was located in Egypt?",
        answers: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
        correctAnswer: 2
      },
      {
        question: "In which year did the Titanic sink?",
        answers: ["1910", "1911", "1912", "1913"],
        correctAnswer: 2
      },
      {
        question: "Which empire was ruled by Julius Caesar?",
        answers: ["Greek Empire", "Roman Empire", "Persian Empire", "Egyptian Empire"],
        correctAnswer: 1
      }
    ],
    medium: [
      {
        question: "Who was known as the 'Iron Lady'?",
        answers: ["Queen Elizabeth II", "Margaret Thatcher", "Eleanor Roosevelt", "Angela Merkel"],
        correctAnswer: 1
      },
      {
        question: "The French Revolution began in which year?",
        answers: ["1789", "1776", "1792", "1799"],
        correctAnswer: 0
      },
      {
        question: "Which civilization built Machu Picchu?",
        answers: ["Maya", "Aztec", "Inca", "Olmec"],
        correctAnswer: 2
      },
      {
        question: "The Berlin Wall fell in which year?",
        answers: ["1987", "1988", "1989", "1990"],
        correctAnswer: 2
      },
      {
        question: "Who painted the ceiling of the Sistine Chapel?",
        answers: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        question: "The Treaty of Westphalia was signed in which year?",
        answers: ["1618", "1635", "1648", "1659"],
        correctAnswer: 2
      },
      {
        question: "Which dynasty ruled China during the construction of the Forbidden City?",
        answers: ["Tang", "Song", "Ming", "Qing"],
        correctAnswer: 2
      },
      {
        question: "The Battle of Hastings took place in which year?",
        answers: ["1066", "1069", "1071", "1076"],
        correctAnswer: 0
      },
      {
        question: "Who was the last pharaoh of Egypt?",
        answers: ["Nefertiti", "Hatshepsut", "Cleopatra VII", "Ankhesenamun"],
        correctAnswer: 2
      },
      {
        question: "The Hundred Years' War was primarily fought between which two countries?",
        answers: ["England and Spain", "France and Germany", "England and France", "Spain and France"],
        correctAnswer: 2
      }
    ]
  }
};

export function getQuizQuestions(subject: 'math' | 'science' | 'history', difficulty: 'easy' | 'medium' | 'hard'): Question[] {
  return quizData[subject][difficulty] || [];
}

export function getRandomQuestions(subject: 'math' | 'science' | 'history', difficulty: 'easy' | 'medium' | 'hard', count: number = 5): Question[] {
  const questions = getQuizQuestions(subject, difficulty);
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
