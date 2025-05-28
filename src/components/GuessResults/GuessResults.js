import {
  NUM_OF_GUESSES_ALLOWED,
  NUM_OF_LETTERS_ALLOWED,
} from "../../constants";
import { checkGuess } from "../../game-helpers";

function GuessResults({ guesses, answer }) {
  const guessesLeftCount = NUM_OF_GUESSES_ALLOWED - guesses.length;

  const checkedGuesses = guesses.map((guess) =>
    checkGuess(guess, answer).map((g) => ({ ...g, id: crypto.randomUUID() }))
  );

  return (
    <div className="guess-results">
      {checkedGuesses.map((guess, index) => (
        <p key={index} className="guess">
          {Array.from(guess).map(({ letter, id, status }) => (
            <span key={id} className={`cell ${status}`} data-key={id}>
              {letter}
            </span>
          ))}
        </p>
      ))}
      {guessesLeftCount > 0 &&
        new Array(guessesLeftCount)
          .fill()
          .map((_) => <EmptyRow key={crypto.randomUUID()} />)}
    </div>
  );
}

function EmptyRow() {
  return (
    <p className="guess">
      {new Array(NUM_OF_LETTERS_ALLOWED).fill("").map((_) => (
        <span key={crypto.randomUUID()} className="cell" />
      ))}
    </p>
  );
}

export default GuessResults;
