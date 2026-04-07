"use strict";

class BookItem {
    public static idCounter: number = 0;
    
    public readonly id: number;
    public readonly title: string;
    public readonly author: string;
    public readonly createdAt: Date;

    constructor(title: string, author: string) {
        this.id = ++BookItem.idCounter;
        this.title = title;
        this.author = author;
        this.createdAt = new Date();
    }

    public getDisplayInfo(): string {
        return `${this.title} - ${this.author}`;
    }

    public isEqual(title: string, author: string): boolean {
        return this.title === title && this.author === author;
    }
}

class BookStorage {
    private books: BookItem[] = [];

    public addBook(book: BookItem): void {
        this.books.push(book);
    }

    public getBooks(): BookItem[] {
        return [...this.books];
    }

    public getCount(): number {
        return this.books.length;
    }

    public exists(title: string, author: string): boolean {
        return this.books.some(book => book.isEqual(title, author));
    }
}

class BookApp {
    private titleInput: HTMLInputElement;
    private authorInput: HTMLInputElement;
    private addButton: HTMLButtonElement;
    private errorDiv: HTMLElement;
    private counterSpan: HTMLElement;
    private booksContainer: HTMLElement;
    private storage: BookStorage;

    constructor() {
        this.titleInput = document.getElementById('bookTitle') as HTMLInputElement;
        this.authorInput = document.getElementById('bookAuthor') as HTMLInputElement;
        this.addButton = document.getElementById('addBookBtn') as HTMLButtonElement;
        this.errorDiv = document.getElementById('errorMessage') as HTMLElement;
        this.counterSpan = document.getElementById('bookCounter') as HTMLElement;
        this.booksContainer = document.getElementById('booksContainer') as HTMLElement;

        this.storage = new BookStorage();

        this.addButton.addEventListener('click', () => this.handleAddBook());
    }

    private normalizeString(str: string): string {
        return str.trim().replace(/\s+/g, ' ');
    }

    private showError(message: string): void {
        this.errorDiv.textContent = message;
        this.errorDiv.classList.add('show');
        
        setTimeout(() => {
            this.errorDiv.classList.remove('show');
        }, 3000);
    }

    private hideError(): void {
        this.errorDiv.classList.remove('show');
    }

    private validateInputs(title: string, author: string): boolean {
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

    private renderUI(): void {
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

    private escapeHtml(str: string): string {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    private clearInputs(): void {
        this.titleInput.value = '';
        this.authorInput.value = '';
        this.titleInput.focus();
    }

    private handleAddBook(): void {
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
    
    private capitalizeWords(str: string): string {
        return str.split(' ')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                  .join(' ');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new BookApp();
});

