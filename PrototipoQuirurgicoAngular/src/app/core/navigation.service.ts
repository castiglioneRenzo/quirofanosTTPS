import { Injectable, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly router = inject(Router);
  private started = false;
  private poppedState = false;

  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.poppedState = event.navigationTrigger === 'popstate';
      } else if (event instanceof NavigationEnd && !this.poppedState) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  navigate(path: string): void {
    void this.router.navigateByUrl(path);
  }
}
