import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { BooksComponent } from './components/books/books';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BooksComponent],  // 👈 add BooksComponent here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}