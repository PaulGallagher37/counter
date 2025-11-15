
import './App.css';
import { useState } from 'react';

function App() {

  const [number, setNumber] = useState(0);

  function plusNumber() {
    setNumber(number + 1)
  }

  function minusNumber() {
    setNumber(number - 1)
  }

  function plusFive() {
    setNumber(number + 5)
  }

  function minusFive() {
    setNumber(number - 5)
  }

  return (
    <div className="App">
      <h1>Counter</h1>
      <div className='number'>
        {number}
      </div>
      <div >
        <button onClick={plusNumber}>+ 1</button>
        <button onClick={minusNumber}>- 1</button>
      </div>
       <div >
        <button onClick={plusFive}>+ 5</button>
        <button onClick={minusFive}>- 5</button>
      </div>
    </div>


  );
}

export default App;
