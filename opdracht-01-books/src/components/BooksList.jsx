import Books from "./Books";
const BooksList = () => {
    return (  
        <section>
            <Books Title="Harry Potter and the sorcerers stone" author="joanne Rowling" img="./images/book-1.png"/>
            <Books Title="Fantasia VI" author="geronimo Stilton" img="./images/book-2.png"/>
            <Books Title="The Hunger Games" author="Suzanne Collins" img="./images/book-3.png"/>

        </section>

    );
}
 
export default BooksList;