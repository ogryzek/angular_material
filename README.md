## Angular Material

Angular application with Material Design, using the [Get Started](https://material.angular.dev/guide/getting-started) documentation.  
  

Create a new Angular application:
```
ng new angular_material
```

Open the `angular_material` application in your text editor. And install Angular Material:
```
ng add @angular/material
```

Add `MatSlideToggleModule` to imports in the component where you want to use it. For example, in a new app with just the app component, you could add it there... 
  
Like this:
```ts
// src/app/app.ts
import { Component, signal } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule],
  template: `
  <h1>Hello World!<h1>
  <mat-slide-toggle>Toggle Me!</mat-slide-toggle>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_material');
}
```