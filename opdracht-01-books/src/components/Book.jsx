import { useState } from "react";

const Book = ({ title, author, img }) => {
    const [timesread, setTimesRead] = useState(0)

    function incrementReadCount(){
        setTimesRead((count) => count + 1)
    }
    return (  
        <section className="Bookscard">
            <h2>{title}</h2>
            <h3>{author}</h3>
            <img src={img} alt={`Omslag van ${title}`} />
            <button onClick={incrementReadCount}>
                {timesread === 0 ? 'Markeer als gelezen' : `Gelezen ${timesread} keer`}
            </button>
        </section>
    );
}
 
export default Book;