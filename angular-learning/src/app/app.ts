import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Textcomponents } from './textcomponents/textcomponents';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Textcomponents],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-learning');
}
