import React from "react";
import { NUM_OF_LETTERS_ALLOWED } from "../../constants";

function Guess({ onGuess, isDisabled }) {
  const [guess, setGuess] = React.useState("");

  function handleChange(e) {
    const newGuess = e.target.value.toUpperCase();
    setGuess(newGuess);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (guess.length < NUM_OF_LETTERS_ALLOWED) {
      return;
    }
    if (onGuess) {
      onGuess(guess);
    }
    setGuess("");
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        title={`Must be ${NUM_OF_LETTERS_ALLOWED} characters`}
        disabled={isDisabled}
        maxLength={`${NUM_OF_LETTERS_ALLOWED}`}
        value={guess}
        pattern={`[a-zA-Z]{${NUM_OF_LETTERS_ALLOWED}}`}
        onChange={handleChange}
      />
    </form>
  );
}

export default Guess;
