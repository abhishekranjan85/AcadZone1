import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-upload-books',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './upload-books.html',
  styleUrls: ['./upload-books.css']
})
export class UploadBooks implements OnInit {
  books: { id: number; title: string; author: string; uploadedBy: string; fileUrl: string }[] = [];
  newTitle: string = "";
  newAuthor: string = "";
  newFile: File | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    // TODO: Change URL to your backend endpoint
    this.http.get<any[]>('http://localhost:3000/api/books').subscribe(
      (data) => {
        this.books = data;
      },
      (error) => {
        console.error('Error loading books', error);
      }
    );
  }

  onFileChange(event: any) {
    this.newFile = event.target.files[0];
  }

  uploadBook() {
    if (!this.newTitle || !this.newAuthor || !this.newFile) {
      alert("Please fill all book details and choose a file.");
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newTitle);
    formData.append('author', this.newAuthor);
    formData.append('file', this.newFile);

    // TODO: Change URL to your backend endpoint
    this.http.post('http://localhost:3000/api/books', formData).subscribe(
      (response) => {
        console.log('Book uploaded', response);
        this.loadBooks();
        this.newTitle = "";
        this.newAuthor = "";
        this.newFile = null;
      },
      (error) => {
        console.error('Error uploading book', error);
      }
    );
  }

  deleteBook(id: number) {
    // TODO: Change URL to your backend endpoint
    this.http.delete(`http://localhost:3000/api/books/${id}`).subscribe(
      (response) => {
        console.log('Book deleted', response);
        this.loadBooks();
      },
      (error) => {
        console.error('Error deleting book', error);
      }
    );
  }
}
