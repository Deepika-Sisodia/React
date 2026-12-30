import { useState } from "react";


const App = () => {
  let [val, setVal] = useState('');


  function submitHandler(e){
    e.preventDefault();
    console.log('Form Submitted by', val);

    setVal('')

  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} >
        <input onChange={(e)=>{setVal(e.target.value)}} type="text" value={val} placeholder="Enter your name"/>
        <button>Submit</button>
      </form>
      
    </div>
  )
}

export default App