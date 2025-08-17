import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../services/data.service';
import { DiscountPipe } from '../../pipes/discount.pipe';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule, DiscountPipe],
  templateUrl: './book-card.html',
  styleUrls: ['./book-card.css']
})
export class BookCardComponent {
  @Input() book!: Book;   // parent will pass the book object
}