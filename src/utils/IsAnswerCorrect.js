export default function isAnswerCorrect(question, userAnswer, answertype) {
  if (!userAnswer) return false;

  switch (answertype) {
    case "mcq":
    case "dropdown":
    case "drag":
      return userAnswer === question.answer;

    case "fill":
      return (
        userAnswer.trim().toLowerCase() === question.answer.trim().toLowerCase()
      );

    default:
      return false;
  }
}
