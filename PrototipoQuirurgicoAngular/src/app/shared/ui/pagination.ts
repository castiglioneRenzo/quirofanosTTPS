import { Component } from '@angular/core';
import { ButtonComponent } from './button';

@Component({
  selector: 'app-pagination',
  imports: [ButtonComponent],
  template: `
    <div class="pagination">
      <span>Mostrando 1–5 de 128</span>
      <div>
        <app-button variant="secondary">Anterior</app-button>
        <span class="page active">1</span>
        <span class="page">2</span>
        <span class="page">3</span>
        <app-button variant="secondary">Siguiente</app-button>
      </div>
    </div>
  `,
})
export class PaginationComponent {}
