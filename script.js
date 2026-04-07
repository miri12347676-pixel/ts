"use strict";
class BookItem {
    static idCounter = 0;
    id;
    title;
    author;
    createdAt;
    constructor(title, author) {
        this.id = ++BookItem.idCounter;
        this.title = title;
        this.author = author;
        this.createdAt = new Date();
    }
    getDisplayInfo() {
        return `${this.title} - ${this.author}`;
    }
    isEqual(title, author) {
        return this.title === title && this.author === author;
    }
}
class BookStorage {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    getBooks() {
        return [...this.books];
    }
    getCount() {
        return this.books.length;
    }
    exists(title, author) {
        return this.books.some(book => book.isEqual(title, author));
    }
}
class BookApp {
    titleInput;
    authorInput;
    addButton;
    errorDiv;
    counterSpan;
    booksContainer;
    storage;
    constructor() {
        this.titleInput = document.getElementById('bookTitle');
        this.authorInput = document.getElementById('bookAuthor');
        this.addButton = document.getElementById('addBookBtn');
        this.errorDiv = document.getElementById('errorMessage');
        this.counterSpan = document.getElementById('bookCounter');
        this.booksContainer = document.getElementById('booksContainer');
        this.storage = new BookStorage();
        this.addButton.addEventListener('click', () => this.handleAddBook());
    }
    normalizeString(str) {
        return str.trim().replace(/\s+/g, ' ');
    }
    showError(message) {
        this.errorDiv.textContent = message;
        this.errorDiv.classList.add('show');
        setTimeout(() => {
            this.errorDiv.classList.remove('show');
        }, 3000);
    }
    hideError() {
        this.errorDiv.classList.remove('show');
    }
    validateInputs(title, author) {
        if (!title || title.length === 0) {
            this.showError('❌ Пожалуйста, введите название книги');
            return false;
        }
        if (!author || author.length === 0) {
            this.showError('❌ Пожалуйста, введите автора книги');
            return false;
        }
        return true;
    }
    renderUI() {
        this.counterSpan.textContent = this.storage.getCount().toString();
        const books = this.storage.getBooks();
        if (books.length === 0) {
            this.booksContainer.innerHTML = '<div class="empty-state">📭 Пока нет книг. Добавьте первую книгу!</div>';
            return;
        }
        this.booksContainer.innerHTML = books.map(book => `
            <div class="book-card">
                <div class="book-title">📖 ${this.escapeHtml(book.title)}</div>
                <div class="book-author">✍️ ${this.escapeHtml(book.author)}</div>
                <div class="book-id">🆔 ID: ${book.id}</div>
            </div>
        `).join('');
    }
    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
    clearInputs() {
        this.titleInput.value = '';
        this.authorInput.value = '';
        this.titleInput.focus();
    }
    handleAddBook() {
        this.hideError();
        let title = this.normalizeString(this.titleInput.value);
        let author = this.normalizeString(this.authorInput.value);
        if (!this.validateInputs(title, author)) {
            return;
        }
        title = this.capitalizeWords(title);
        author = this.capitalizeWords(author);
        if (this.storage.exists(title, author)) {
            this.showError('⚠️ Такая книга уже есть в списке!');
            return;
        }
        const newBook = new BookItem(title, author);
        this.storage.addBook(newBook);
        this.renderUI();
        this.clearInputs();
    }
    capitalizeWords(str) {
        return str.split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new BookApp();
});
