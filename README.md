# Mini Project: Drag and Drop

This is a repository for our Drag and Drop application project in Angular, using Angular Material.  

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
  
## Drag and Drop Setup

Now that we have our application set up with `@angular/material` let's get to work!  
  
We need 5 components: `header`, `home`, `side-nav`, `task`, `tasks`. This time, when we use the Angular generator, we're going to put our components in a components directory.  
  
```
ng generate component components/header
ng generate component components/home
ng generate component components/side-nav
ng generate component components/task
ng generate component components/tasks
```

In our header component, we are going to add [`OnInit()`](https://angular.dev/api/core/OnInit) and `ToggleSideNav()` methods. The `ToggleSideNav()` method will be for toggling the [sidenav](https://material.angular.dev/components/sidenav/overview) material component.  
  
```ts
// src/app/components/header/header.ts
import { Component } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  ngOnInit(): void {}
  onToggleSideNav() {
    this.sideNavToggle.emit();
  }
}
```

And our `header.html` template will have a [`mat-toolbar`](https://material.angular.dev/components/toolbar/overview) component, with a button that has an onclick event bound to the `onToggleSideNav()` method.  
  
```html
<mat-toolbar>
  <div>
    <button mat-button (click)="onToggleSideNav()">
      <mat-icon>Menu</mat-icon>
    </button>
  </div>
  <div class="navbar">
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">Tasks</a></li>
      <li style="border-right: none;"><a href="#">About</a></li>
      <li style="float: right; border-right: none;"><a href="#">Register</a></li>
      <li style="float: right;"><a href="#">Login</a></li>
    </ul>
  </div>
</mat-toolbar>
```




