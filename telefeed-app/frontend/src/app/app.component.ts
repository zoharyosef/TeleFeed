import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule],
  template: `
    <header class="app-header">
      <h1>Telefeed</h1>
      <nav>
        <a routerLink="/feed" routerLinkActive="active">Feed</a>
        <a routerLink="/login" routerLinkActive="active">Login</a>
      </nav>
    </header>
    <main class="app-main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .app-header { background-color: #0088cc; color: white; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif; }
    .app-header h1 { margin: 0; font-size: 1.5rem; }
    nav a { color: #e0f2fe; text-decoration: none; margin-left: 20px; font-weight: bold; }
    nav a.active { color: white; border-bottom: 2px solid white; padding-bottom: 2px; }
    .app-main { padding: 20px; min-height: calc(100vh - 100px); background-color: #f9f9f9; }
  `]
})
export class AppComponent {
  title = 'frontend';
}
