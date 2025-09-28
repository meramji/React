function Decrement({ counts, setcounts }) {
  return (
    <>
      <button onClick={() => setcounts(counts - 1)}>Decrement</button>
    </>
  );
}

export default Decrement;
