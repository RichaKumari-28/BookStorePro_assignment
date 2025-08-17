import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { DataService, Book } from '../../services/data.service';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { BookCardComponent } from '../book-card/book-card';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, BookCardComponent],
  templateUrl: './books.html',
  styleUrls: ['./books.css']
})
export class BooksComponent implements OnInit {
  books: Book[] = []; // manual subscribe
  books$!: Observable<Book[]>; // async pipe

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.books$ = this.dataService.getBooks();

    this.dataService.getBooks().subscribe(data => {
      this.books = data;
    });
  }
}