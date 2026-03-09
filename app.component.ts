import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  apiUrl = "http://localhost:5038/api/books";

  books: any[] = [];

  newBook = {
    title: '',
    description: '',
    price: 0
  };

  editBook: any = null;

  constructor(private http: HttpClient) {
    this.getBooks();
  }

  getBooks() {
    this.http.get<any[]>(this.apiUrl + "/GetBooks")
      .subscribe(data => {
        this.books = data;
      });
  }

  addBook() {
    const formData = new FormData();
    formData.append("title", this.newBook.title);
    formData.append("description", this.newBook.description);
    formData.append("price", this.newBook.price.toString());

    this.http.post(this.apiUrl + "/AddBook", formData)
      .subscribe(() => {
        this.newBook = { title: '', description: '', price: 0 };
        this.getBooks();
      });
  }

  deleteBook(id: string) {
    this.http.delete(this.apiUrl + "/DeleteBook?id=" + id)
      .subscribe(() => {
        this.getBooks();
      });
  }
  selectedBook: any = null; // store book details to display

viewBook(id: string) {
  this.http.get(this.apiUrl + "/GetBookById?id=" + id)
    .subscribe(book => {
      this.selectedBook = book;
    });
}

  startEdit(book: any) {
    this.editBook = { ...book };
  }

  updateBook() {

    const formData = new FormData();
    formData.append("id", this.editBook.id);
    formData.append("title", this.editBook.title);
    formData.append("description", this.editBook.desc);
    formData.append("price", this.editBook.price);

    this.http.put(this.apiUrl + "/UpdateBook", formData)
      .subscribe(() => {
        this.editBook = null;
        this.getBooks();
      });
  }
}
