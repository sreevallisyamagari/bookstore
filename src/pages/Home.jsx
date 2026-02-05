import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/books")
            .then(res => setBooks(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div>
            <h1>Online Book Store</h1>

            {books.length === 0 && <p>No books found</p>}

            {books.map(book => (
                <div key={book._id}>
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <p>₹{book.price}</p>
                </div>
            ))}
        </div>
    );
}

export default Home;
