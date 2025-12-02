// app.js - DOM Book Management
const BOOK_IMAGE = 'https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg';


let books = JSON.parse(localStorage.getItem('books') || '[]');


// Elements
const bookForm = document.getElementById('bookForm');
const titleEl = document.getElementById('title');
const authorEl = document.getElementById('author');
const categoryEl = document.getElementById('category');
const booksGrid = document.getElementById('booksGrid');
const sortAZ = document.getElementById('sortAZ');
const sortZA = document.getElementById('sortZA');
const filterEl = document.getElementById('filter');
const clearBtn = document.getElementById('clearBtn');


function save() {
localStorage.setItem('books', JSON.stringify(books));
}


function createBookObject(title, author, category){
return { title: title.trim(), author: author.trim(), category, imageUrl: BOOK_IMAGE, id: Date.now() };
}


function addBook(book){
books.push(book);
save();
renderBooks();
}


function deleteBook(id){
books = books.filter(b => b.id !== id);
save();
renderBooks();
}


function clearAll(){
if(!confirm('Clear all books?')) return;
books = [];
save();
renderBooks();
}


function renderBooks(){
const filter = filterEl.value;
let toShow = (filter === 'All') ? books.slice() : books.filter(b => b.category === filter);


booksGrid.innerHTML = '';
if(toShow.length === 0){
booksGrid.innerHTML = '<div class="empty">No books to show.</div>';
return;
}


toShow.forEach(b => {
const card = document.createElement('div');
card.className = 'book-card card';


card.innerHTML = `
<img src="${b.imageUrl}" alt="book image" />
<h4>${escapeHtml(b.title)}</h4>
<p>${escapeHtml(b.author)}</p>
<div class="card-meta">
<small>${b.category}</small>
<button class="delete-btn" data-id="${b.id}">Delete</button>
</div>
`;


renderBooks();