// Array of book objects
let books = [
    { title: "Python Basics", author: "John", available: true },
    { title: "JavaScript Guide", author: "David", available: false }
];

// Add Book
function addBook(title, author, available) {
    books.push({
        title: title,
        author: author,
        available: available
    });
}

// Search Book
function searchBook(title) {
    return books.find(function(book) {
        return book.title === title;
    });
}

// Display Books
function displayBooks() {
    console.log("Books:");
    for (let book of books) {
        console.log(book);
    }
}

// Count Available Books
function countAvailableBooks() {
    let count = 0;

    for (let book of books) {
        if (book.available) {
            count++;
        }
    }

    return count;
}

// Add a new book
addBook("C Programming", "Dennis", true);

// Display results
displayBooks();

console.log("Search Result:", searchBook("Python Basics"));

console.log("Available Books =", countAvailableBooks());