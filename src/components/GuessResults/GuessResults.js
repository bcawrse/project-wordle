function GuessResults({ guesses }) {
  console.log({ guesses, isArray: Array.isArray(guesses) });
  return (
    <div className="guess-results">
      {Array.isArray(guesses) &&
        guesses.map((guess) => (
          <p key={guess} className="guess">
            {guess}
          </p>
        ))}
    </div>
  );
}

export default GuessResults;
