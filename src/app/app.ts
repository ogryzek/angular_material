import { Component, signal } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, MatSliderModule],
  template: `
  <h1>Hello World!<h1>
  <mat-slide-toggle>Toggle Me!</mat-slide-toggle>
  <div>
    <mat-slider>
      <input matSliderThumb value="1.5">
    </mat-slider>
  </div>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_material');
}
