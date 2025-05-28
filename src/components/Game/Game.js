import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import Guess from "../Guess";
import GuessResults from "../GuessResults";
import {
  NUM_OF_GUESSES_ALLOWED,
  NUM_OF_LETTERS_ALLOWED,
} from "../../constants";

// Pick a random word on every pageload.
const answer = sample(WORDS.filter((w) => w.length === NUM_OF_LETTERS_ALLOWED));

function Game() {
  const [guesses, setGuesses] = React.useState([]);
  const isWinner = guesses.includes(answer);
  const isOutOfGuesses = guesses.length === NUM_OF_GUESSES_ALLOWED;

  function handleGuess(guess) {
    if (
      !guesses.includes(guess) &&
      guess?.length === NUM_OF_LETTERS_ALLOWED &&
      guesses.length < NUM_OF_GUESSES_ALLOWED
    ) {
      setGuesses((guesses) => [...guesses, guess]);
    }
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <Guess onGuess={handleGuess} isDisabled={isOutOfGuesses || isWinner} />
      {isWinner && (
        <div className="happy banner">
          <p>
            <strong>Congratulations!</strong> Got it in
            <strong> {guesses.length} guesses</strong>.
          </p>
        </div>
      )}
      {isOutOfGuesses && !isWinner && (
        <div class="sad banner">
          <p>
            Sorry, the correct answer is <strong>{answer}</strong>.
          </p>
        </div>
      )}
    </>
  );
}

export default Game;
