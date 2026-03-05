import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [result, setResult] = React.useState("");
  const [a, setA] = React.useState("");
  const [b, setB] = React.useState("");
  const [error, setError] = React.useState(false);

  /* You will need some function to handle the key pressed and button events */
  function onA(event){
    setA(event.target.value);
    setResult("");
  }

  function onB(event){
    setB(event.target.value);
    setResult("");
  }

  function onCompute(){
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if(isNaN(numA) || isNaN(numB)){
      setError(true);
      setResult("Error: Please enter valid numbers for A and B.");
    }
    else{
      setError(false);
      setResult(numA + numB);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>
      
      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
  
      {error ? <p style={{color: "red"}}>{result}</p> : <input value={result} disabled />}
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
