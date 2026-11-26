import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-link',
  template: `
    <span class="link" (click)="go()">{{ name() }}</span>
  `,
})
export class PatientLinkComponent {
  readonly name = input('María González');
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/pacientes/1');
  }
}
