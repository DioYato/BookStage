import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { BooksComponent } from './pages/books/books';
import { ComicsComponent } from './pages/comics/comics';
import { EbookComponent } from './pages/ebook/ebook';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'libri', component: BooksComponent },
  { path: 'fumetti', component: ComicsComponent },
  { path: 'ebook', component: EbookComponent }
];
