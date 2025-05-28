import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import Guess from "../Guess";
import GuessResults from "../GuessResults";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  function handleGuess(guess) {
    if (
      !guesses.includes(guess) &&
      guess?.length === 5 &&
      guesses.length < NUM_OF_GUESSES_ALLOWED
    ) {
      setGuesses((guesses) => [...guesses, guess]);
    }
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <Guess onGuess={handleGuess} />
    </>
  );
}

export default Game;
