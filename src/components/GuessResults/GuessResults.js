import { NUM_OF_GUESSES_ALLOWED } from "../../constants";

function GuessResults({ guesses }) {
  const guessesLeftCount = NUM_OF_GUESSES_ALLOWED - guesses.length;
  console.log({ guesses, guessesLeftCount });

  return (
    <div className="guess-results">
      {guesses.map((guess) => (
        <p key={guess} className="guess">
          {Array.from(guess).map((letter, index) => (
            <span key={index} className="cell">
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
