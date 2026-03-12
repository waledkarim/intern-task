import DragBlankQuestion from "./answer/DragBlankQuestion";
import DropdownBlankQuestion from "./answer/DropdownBlankQuestion";
import McqQuestion from "./answer/MCQQuestion";
import TextBlankQuestion from "./answer/TextBlankQuestion";

export default function QuestionType({
  question,
  answerType,
  value,
  onChange,
}) {
  switch (answerType) {
    case "mcq":
      return (
        <McqQuestion question={question} value={value} onChange={onChange} />
      );

    case "fill":
      return (
        <TextBlankQuestion
          question={question}
          value={value}
          onChange={onChange}
        />
      );

    case "dropdown":
      return (
        <DropdownBlankQuestion
          question={question}
          value={value}
          onChange={onChange}
        />
      );

    case "drag":
      return (
        <DragBlankQuestion
          question={question}
          value={value}
          onChange={onChange}
        />
      );

    default:
      return <p>Unknown question type</p>;
  }
}
