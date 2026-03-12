export default function DropdownBlankQuestion({ question, value, onChange }) {
  return (
    <div>
      <p>
        {question.question}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>
            Select answer
          </option>
          {question.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </p>
    </div>
  );
}
