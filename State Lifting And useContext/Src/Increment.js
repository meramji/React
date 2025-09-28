function Increment({ counts, setcounts }) {
  return (
    <>
      <h2> child counter is : {counts} </h2>
      <button onClick={() => setcounts(counts + 1)}>Increment</button>
    </>
  );
}

export default Increment;
