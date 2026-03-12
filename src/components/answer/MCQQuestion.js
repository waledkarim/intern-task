export default function McqQuestion({ question, value, onChange }) {
  return (
    <div>
      <p>{question.question}</p>

      {question.options.map((option) => (
        <label key={option} style={{ display: "block", marginBottom: 8 }}>
          <input
            type="radio"
            name={`question-${question.id}`}
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
          />{" "}
          {option}
        </label>
      ))}
    </div>
  );
}
