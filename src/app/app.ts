import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from './components/search-bar/search-bar';
import { IconBar } from './components/icon-bar/icon-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, IconBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pinterest2');
}
