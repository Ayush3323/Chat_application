import { useState, useEffect, useMemo } from 'react';
import { React } from 'react'
import { io } from "socket.io-client"

const App = () => {
  const socket = useMemo(() => io("http://localhost:3000"), []);

  const [message, setMessage] = useState("Hi")

  const handleChange = ((e) => {
    setMessage(e.target.value)
  })

  const handleSubmit = ((e) => {
    e.preventDefault();
    socket.emit("message", message);
    setMessage("");
  })

  useEffect(() => {

    socket.on("connect", () => {
      console.log("connected", socket.id);
    })
    socket.on("welcome", (s) => { console.log(s, socket.id) })

    socket.on("recive-message", (data) => {
      console.log(data);
    })

    return () => {
      socket.disconnect();
    }
  }, [])

  return (
    <div>
      <h1>Welcome to the socket.io</h1>
      <form onSubmit={handleSubmit}>
        <input value={message} onChange={handleChange} id='input'></input>
        <button type="submit">submit</button>
      </form>
    </div>
  )
}

export default App