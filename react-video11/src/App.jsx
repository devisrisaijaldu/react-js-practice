import React, { useRef } from 'react'

const App = () => {
  const inputRef = useRef(null)

  const handleClick = () => {
    inputRef.current.focus()
  }

  return (
    <div>
      <h1>useRef Practice</h1>

      <input ref={inputRef} placeholder="Enter your name" />

      <button onClick={handleClick}>
        Focus Input
      </button>
    </div>
  )
}

export default App