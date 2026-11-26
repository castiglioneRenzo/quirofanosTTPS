import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar';
import { TopbarComponent } from './topbar';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <div class="app">
      <app-sidebar [open]="menu()" (closed)="close()" />
      <div class="main">
        <app-topbar (menu)="open()" />
        <main class="content"><router-outlet /></main>
      </div>
    </div>
  `,
})
export class ShellComponent {
  protected readonly menu = signal(false);

  protected open(): void {
    this.menu.set(true);
  }

  protected close(): void {
    this.menu.set(false);
  }
}
