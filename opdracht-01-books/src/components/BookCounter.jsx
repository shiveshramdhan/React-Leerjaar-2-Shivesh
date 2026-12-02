const BookCounter = ({count}) => {
    return (  
        <h2 className="BooksCount">
            {count} {count === 1 ? 'boek' : 'boeken'} om te ontdekken
        </h2>

    );
}
 
export default BookCounter;