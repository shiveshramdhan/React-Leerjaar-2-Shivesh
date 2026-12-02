import { useState } from 'react';
import './App.css'
import MovieList from './components/movieList'
import Movie from './components/movie';



function App() {

 const [number, setNumber] = useState(10)
 const [Book, setBook] = useState([
  {Title: "book1", author: "book2"},
  {Title: "book3", author: "book4"},
  {Title: "book5", author: "book6"},
  {Title: "book7", author: "book8"}
 ])
  
 function changeNumber(){
  setNumber(number + 1)
 }

  return (
    <>
   <h1>hello world</h1>
   <h2> het getal is {number}</h2>
   </>
  )
}

  
export default App
