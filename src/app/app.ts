import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Photos } from '@features/photos/photos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Photos],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('pdf-info');
}
