// One answer choice. The radio button sits inside the label,
// so clicking anywhere on the row selects it (and it works with the keyboard).
// status is optional: "correct" or "wrong" changes the colour.

function Option({ letter, text, name, checked, onChange, status }) {
  let className = "option";
  if (checked) className += " selected";
  if (status) className += " " + status;

  return (
    <label className={className}>
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      <span className="option-letter" aria-hidden="true">
        {letter}
      </span>
      {/* React shows text safely, so "<a>" appears as text, not as a tag */}
      <span className="option-text">{text}</span>
    </label>
  );
}

export default Option;
