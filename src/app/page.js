"use client";

import QuestionType from "@components/QuestionType";
import questions from "@data/questions";
import isAnswerCorrect from "@utils/IsAnswerCorrect";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const totalQuestions = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerType, setAnswerType] = useState("");
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const currentQuestion = questions[currentIndex];
  const router = useRouter();

  const saveAnswer = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const nextQuestion = () => {
    const userAnswer = answers[currentQuestion.id];

    if (!userAnswer || userAnswer === "") {
      alert("Please answer this question before continuing.");
      return;
    }
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const submitAnswer = () => {
    const score = questions.reduce((total, question) => {
      const userAnswer = answers[question.id];
      return (
        total + (isAnswerCorrect(question, userAnswer, answerType) ? 1 : 0)
      );
    }, 0);
    setScore(score);

    router.push("/complete");
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const moveToQuestion = (questionIndex) => {
    setCurrentIndex(questionIndex);
  };

  return (
    <>
      <header className="py-2 border">
        <div className="wrapper flex justify-between items-center">
          <span>React Interview Practice Dashboard</span>
          <div className="flex gap-x-3">
            <span>Total Questions: {totalQuestions}</span>
            <span>Answered Questions: {Object.keys(answers).length}</span>
            <span>Current Score: {score}</span>
          </div>
        </div>
      </header>
      <main className="h-screen flex">
        <aside className="flex flex-col gap-y-2 w-62 border h-full p-4">
          <div className="flex flex-col gap-y-2">
            <h2>How do you want to answer?</h2>

            <label>
              <input
                type="radio"
                name="type"
                value="mcq"
                checked={answerType === "mcq"}
                onChange={(e) => setAnswerType(e.target.value)}
              />
              MCQ
            </label>

            <label>
              <input
                type="radio"
                name="type"
                value="fill"
                checked={answerType === "fill"}
                onChange={(e) => setAnswerType(e.target.value)}
              />
              Fill-in-the-Blank
            </label>

            <label>
              <input
                type="radio"
                name="type"
                value="dropdown"
                checked={answerType === "dropdown"}
                onChange={(e) => setAnswerType(e.target.value)}
              />
              Dropdown
            </label>

            <label>
              <input
                type="radio"
                name="type"
                value="drag"
                checked={answerType === "drag"}
                onChange={(e) => setAnswerType(e.target.value)}
              />
              Drag-drop
            </label>
          </div>
          <div className="flex flex-col gap-y-2">
            <h1>Questions</h1>
            <div className="flex flex-col gap-y-2">
              {questions.map((question, id) => (
                <button
                  key={id}
                  onClick={() => moveToQuestion(id)}
                  className={`px-3 py-t border font-bold ${question.id === currentQuestion.id ? "text-amber-200" : answers[question.id] ? "text-green-500" : "text-gray-500"}`}
                >
                  Question number: {question.id}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <div className="px-10 grow">
          <h1>
            Question {currentIndex + 1} of {questions.length}
          </h1>
          <section>
            {answerType === "" ? (
              <p>Select a way to answer your questions</p>
            ) : (
              <QuestionType
                question={currentQuestion}
                answerType={answerType}
                value={answers[currentQuestion.id] ?? ""}
                onChange={(value) => saveAnswer(currentQuestion.id, value)}
              />
            )}
          </section>
          <div className="wrapper flex justify-between items-center py-2">
            <button onClick={() => prevQuestion()}>Previous Question</button>
            <button onClick={() => submitAnswer()}>Submit Answer</button>
            <button onClick={() => nextQuestion()}>Next question</button>
          </div>
        </div>
      </main>
    </>
  );
}
