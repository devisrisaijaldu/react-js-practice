
import React,{useState} from "react";
import "./App.css";

const App = () => {
  const [show, setShow] = useState(false);
  const handleButton = () => {
    //if(show === true) {
      //setShow(false);
    //} else {
     // setShow(true);
    //}
    setShow(!show);
  };
  return (
    <div>
      <button onClick={handleButton}>
        {show ? "Hide" : "Show"}
      </button>
      {show && <p>this is a secret message</p>}
    </div>
  );
};

export default App;
