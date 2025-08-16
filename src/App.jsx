import { useState, useEffect } from 'react';
import './App.css';
import Cards from './Cards.jsx';
import Scoreboard from './Scoreboard.jsx';

function App() {
  
  const gifs = {
    thumbsUpMeme: "https://api.giphy.com/v1/gifs/111ebonMs90YLu?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    ohhMeme: "https://api.giphy.com/v1/gifs/cF7QqO5DYdft6?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    cheersMeme: "https://api.giphy.com/v1/gifs/bKBM7H63PIykM?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    mindBlownMeme: "https://api.giphy.com/v1/gifs/Um3ljJl8jrnHy?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    simpsonMeme: "https://api.giphy.com/v1/gifs/4pMX5rJ4PYAEM?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    diCaprioMeme: "https://api.giphy.com/v1/gifs/kd9BlRovbPOykLBMqX?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    fineMeme: "https://api.giphy.com/v1/gifs/QMHoU66sBXqqLqYvGO?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    catMeme: "https://api.giphy.com/v1/gifs/o0vwzuFwCGAFO?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    obamaMeme: "https://api.giphy.com/v1/gifs/EsmlrgWNx5v0Y?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    nodMeme: "https://api.giphy.com/v1/gifs/NEvPzZ8bd1V4Y?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    confusedMeme: "https://api.giphy.com/v1/gifs/kaq6GnxDlJaBq?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
    whatMeme: "https://api.giphy.com/v1/gifs/xL7PDV9frcudO?api_key=gRHbmYjyB9NjCNRUJFdvc2HnSBIM08v1&rating=g",
  }

  const [finalUrls, setFinalUrls] = useState({});
  const [cardClicked, setCardClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // On mount, fetch data from api
  useEffect (() => {
    for (const [key, value] of Object.entries(gifs)) {
      fetch(value, {mode: 'cors'})
      .then(function(response) {
        return response.json();
      })
      .then(function(response) {
        setFinalUrls(prev => ({...prev, [key]: response.data.images.original_still.url}));
      })
    }
}, [])

  return (
    <div id="container">
      <div id="header">
        <h1>Memeory Game</h1>
      </div>
      <div id="main-content">
        <div id="scoreboard">
          <Scoreboard score={score} bestScore={bestScore}/>
        </div>
        <div id="grid-container">
          <Cards finalUrls={finalUrls} cardClicked={cardClicked} setCardClicked={setCardClicked} score={score} setScore={setScore} bestScore={bestScore} setBestScore={setBestScore}/>
        </div>
      </div>
    </div>
  )
}

export default App
