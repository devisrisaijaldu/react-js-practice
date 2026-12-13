import React from 'react'

const Child = ({ count, counter }) => {
    
    const incrementbutton = () => {
        counter(count + 1);
    };
    const decrementbutton = () => {
        counter(count - 1);
    };
       const resetbutton = () => {
        counter(0);
    };
    return (
        <div>
            <p>{count}</p>
            <button onClick={incrementbutton}>Increment</button>
            <button onClick={decrementbutton}>Decrement</button>
            <button onClick={resetbutton}>Reset</button>
        </div>
    );
    };

export default Child;