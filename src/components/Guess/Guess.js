import React from "react";

function Guess({ onGuess }) {
  const [guess, setGuess] = React.useState("");

  function handleChange(e) {
    const newGuess = e.target.value.toUpperCase();
    setGuess(newGuess);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (guess.length < 5) return;

    console.log({ guess });

    if (onGuess) {
      onGuess(guess);
    }
    setGuess("");
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label for="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        title="Must be 5 characters"
        maxlength="5"
        value={guess}
        pattern="[a-zA-Z]{5}"
        onChange={handleChange}
      />
    </form>
  );
}

export default Guess;
