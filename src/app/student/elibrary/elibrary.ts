import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-elibrary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './elibrary.html',
  styleUrls: ['./elibrary.css']
})
export class Elibrary implements OnInit {
  searchTerm: string = "";
  books: { title: string; teacher: string }[] = [];
  filteredBooks: { title: string; teacher: string }[] = [];

  ngOnInit() {
    // Example: backend se yeh list fetch hogi
    this.books = [
      { title: "Data Structures", teacher: "Mr. Sharma" },
      { title: "Operating Systems", teacher: "Ms. Gupta" },
      { title: "Database Management", teacher: "Mr. Verma" },
      { title: "Computer Networks", teacher: "Ms. Mehta" }
    ];

    this.filteredBooks = this.books;
  }

  searchBooks() {
    const term = this.searchTerm.toLowerCase();
    this.filteredBooks = this.books.filter(book => book.title.toLowerCase().includes(term));
  }
}
