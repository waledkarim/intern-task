const questions = [
  {
    id: 1,
    question: "What hook is used for managing state in React?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    answer: "useState",
  },
  {
    id: 2,
    question: "Which hook runs after a component renders?",
    options: ["useEffect", "useMemo", "useState", "useRef"],
    answer: "useEffect",
  },
  {
    id: 3,
    question: "Which hook is used to memoize expensive calculations?",
    options: ["useMemo", "useState", "useEffect", "useReducer"],
    answer: "useMemo",
  },
  {
    id: 4,
    question: "Which hook is used to reference DOM elements?",
    options: ["useRef", "useMemo", "useState", "useEffect"],
    answer: "useRef",
  },
  {
    id: 5,
    question: "Which hook is used for global state sharing?",
    options: ["useContext", "useEffect", "useMemo", "useRef"],
    answer: "useContext",
  },
];

export default questions;
