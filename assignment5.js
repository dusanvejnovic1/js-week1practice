/* ## 5. Book Library Search

Manage a small book library and search for books.

- Store five books with title and author in a data structure.
- Add a new book.
- Search for books by a given author and display the results.
 */

let libraryList = [
    { title: 'Title1', author: 'Author1' },
    { title: 'Title2', author: 'Author1' },
    { title: 'Title3', author: 'Author3' },
    { title: 'Title4', author: 'Author4' },
    { title: 'Title5', author: 'Author2' },
];

function addBook(title, author) {
    libraryList.push({ title: title, author: author })
};

addBook('Title6', 'Author2');

function searchByAuthor(author) {
    filterAuthor = libraryList.filter(aut => aut.author === author)
    console.log(`Books we have by ${author}:`)
    filterAuthor.forEach(tit => console.log(`${tit.title}`))
};

searchByAuthor('Author1');
searchByAuthor('Author2');
searchByAuthor('Author3');
searchByAuthor('Author4');