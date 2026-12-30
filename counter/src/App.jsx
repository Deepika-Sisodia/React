import { useState } from "react";

const App = () => {

  let [val, setVal] = useState(0);

  let increase = ()=>{
    setVal(val+1);
  }

  let decrease = ()=>{
    setVal(val-1);
  }

  return (
    <div className="main">
      <h1>Counter</h1>
      <div className="box">{val}</div>
      <div className="btn">
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
      </div>
    </div>
  )
}

export default App