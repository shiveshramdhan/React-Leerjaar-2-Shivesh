import Book from "./Book";
import { useState } from "react";
import BookCounter from "./BookCounter";
const BooksList = () => {
  //maak een useState genaamd books en setBooks en de huidige status is een lge array
  const [books, setBooks] = useState([
    //maak 1 object met een title en dan als waarde je boek titel en dat ook voor author en img
    {
      title: "Harry Potter and the sorcerers stone",
      author: "joanne Rowling",
      img: "./images/book-1.png",
    },
    {
      title: "Fantasia VI",
      author: "geronimo Stilton",
      img: "./images/book-2.png",
    },
    {
      title: "The Hunger Games",
      author: "Suzanne Collins",
      img: "./images/book-3.png",
    },
      {
      title: "The Hunger Games",
      author: "Suzanne Collins",
      img: "./images/book-3.png",
    },
        {
      title: "The Hunger Games",
      author: "Suzanne Collins",
      img: "./images/book-3.png",
    },
  ]);
  return (
    <section>
      {/* <Books Title="Harry Potter and the sorcerers stone" author="joanne Rowling" img="./images/book-1.png"/> */}
      <BookCounter count={books.length} />
      {books.map((book) => (
        <Book title={book.title} author={book.author} img={book.img} />
        
      ))}
    </section>
  );
};

export default BooksList;
