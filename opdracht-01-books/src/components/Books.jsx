const Books = ({Title,author, img}) => {
    return (  
        <section className="Bookscard">
            <h2>{Title}</h2>
            <h3>{author}</h3>
            <img src={img} alt="" />
        </section>
    );
}
 
export default Books;