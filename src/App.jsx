
import React, { useState } from 'react'

const App = () => {

  // Object state for all input fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  // Reusable handleChange function
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Reset form after submit
  const handleSubmit = (e) => {
    e.preventDefault()

    setFormData({
      name: "",
      email: "",
      password: ""
    })
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Submit</button>

      </form>

      <h3>Name: {formData.name}</h3>
      <h3>Email: {formData.email}</h3>
      <h3>Password: {formData.password}</h3>

    </div>
  )
}

export default App
