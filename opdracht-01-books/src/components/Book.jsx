import { useState } from "react";

const Book = ({title,author, img}) => {
    const [timesread, setTimesRead] = useState(0)

    function incrementReadCount(){
        setTimesRead(timesread+1)
    }
    return (  
        <section className="Bookscard">
            <h2>{title}</h2>
            <h3>{author}</h3>
            <img src={img} alt="" />
            <button onClick={incrementReadCount}>aantal keer gelezen: {timesread} </button>
        </section>
    );
}
 
export default Book;