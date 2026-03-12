export default function TextBlankQuestion({ question, value, onChange }) {
  return (
    <div>
      <p>{question.question}</p>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your answer"
      />
    </div>
  );
}
