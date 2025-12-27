import React from 'react';
export default function Counter() {
  const [counter, setCounter] = React.useState(0);

  function add() {
    setCounter(counter + 1);
  }

  function subtract() {
    setCounter(counter - 1);
  }

  function reset() {
    setCounter(0);
  }

  return (
    <main>
      <div className="counter-box">
        <h2>Counter App</h2>
        <h1 id="count">{counter}</h1>

        <button className="minus" onClick={subtract}>
          -
        </button>
        <button className="plus" onClick={add}>
          +
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>
    </main>
  );
}
