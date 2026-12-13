import React,{useState} from "react";
import "./App.css";
import Child from "./Child";
const App = () => {
  
  const [count, setCount] = useState(0);

return (
<div>
  <h2>Counter App</h2>
 <Child count={count} counter={setCount} />
</div>
   );
};
export default App;
