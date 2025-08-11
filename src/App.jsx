import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div id="container">
      <div id="header">
        <h1>Memeory Game</h1>
      </div>
      <div id="main-content">
        <div id="scoreboard">
          <p>Current Score:</p>
          <p>Best Score:</p>
        </div>
        <div id="grid-container">
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
          <div className="card"></div>
        </div>
      </div>
    </div>
  )
}

export default App
