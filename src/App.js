import './App.css';
import {useState} from 'react';

function App() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [sum, setSum] = useState(0);
  const [diff, setDiff] = useState(0);

  const handleAdd = (e) => {
    e.preventDefault();
    setSum(parseInt(num1) + parseInt(num2));
  }

  const handleSubtract = (e) => {
    e.preventDefault();
    setDiff(num1 - num2);
  }

  return (
    <div>
        <form>
          <input type="number" placeholder="Enter number 1" value={num1} onChange={(e)=>setNum1(e.target.value)}/> <br />
          <input type="number" placeholder="Enter number 2" value={num2} onChange={(e)=>setNum2(e.target.value)}/> <br />
          <button type="button" onClick={handleAdd}> Add </button> &nbsp;
          <button type="button" onClick={handleSubtract}> Subtract </button> <br />
          Sum is: {sum} <br />
          Difference is: {diff}
        </form>
    </div>
  );
}

export default App;
