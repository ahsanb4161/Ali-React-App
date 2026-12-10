import Player from "./components/Player"
import './App.css';
import { useEffect, useState } from "react";
import Usman from "./components/Usman";


function App() {

  const [songs] =useState([
    {
      title: "Titaliyaan",
      artist: "Hardy Sandhu",
      img_src: "./images/one.jpg",
      src: "/songs/one.mp4",
    },
     {
      title: "care ni",
      artist: "yo yo saab",
      img_src: "./images/two.jpg",
      src: "/songs/two.mp4",
    },
    {
      title: "Burj Khalifa",
      artist: "Shashi",
      img_src: "./images/three.png",
      src: "/songs/three.mp4",
    },

  ])


  const [currentSongIndex,setCurrentSongIndex] = useState(0);
  const [nextSongIndex,setNextSongIndex] = useState(0);

  useEffect(()=>{
   setNextSongIndex(()=>{
    if(currentSongIndex + 1 > songs.length - 1){
      return 0
    } else{
     return currentSongIndex + 1 
    }
   })
  },[currentSongIndex, songs.length])  
  return (
    <div className="App">
    <Player 
    currentSongIndex = {currentSongIndex}
    setCurrentSongIndex = {setCurrentSongIndex}
    nextSongIndex = {nextSongIndex}
    songs = {songs}
    />
   <Usman />
    </div>
  );
}

export default App;
