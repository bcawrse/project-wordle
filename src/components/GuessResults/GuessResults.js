import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { checkGuess } from "../../game-helpers";

function GuessResults({ guesses, answer = "" }) {
  const guessesLeftCount = NUM_OF_GUESSES_ALLOWED - guesses.length;

  const checkedGuesses = guesses.map((guess) =>
    checkGuess(guess, answer).map((g) => ({ ...g, id: crypto.randomUUID() }))
  );
  console.log({ guesses, guessesLeftCount, checkedGuesses });

  return (
    <div className="guess-results">
      {checkedGuesses.map((guess) => (
        <p key={guess} className="guess">
          {Array.from(guess).map(({ letter, id, status }) => (
            <span key={id} className={`cell ${status}`}>
              {letter}
            </span>
          ))}
        </p>
      ))}
      {guessesLeftCount > 0 &&
        new Array(guessesLeftCount)
          .fill("")
          .map((_, index) => <EmptyRow key={index} />)}
    </div>
  );
}

function EmptyRow() {
  return (
    <p className="guess">
      {new Array(5).fill("").map((_, index) => (
        <span key={index} className="cell" />
      ))}
    </p>
  );
}

export default GuessResults;
