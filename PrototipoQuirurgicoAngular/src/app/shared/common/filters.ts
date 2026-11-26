import { Component, input } from '@angular/core';
import { ButtonComponent, CardComponent, IconComponent, InputComponent, SelectComponent } from '../ui';

@Component({
  selector: 'app-filters',
  imports: [ButtonComponent, CardComponent, IconComponent, InputComponent, SelectComponent],
  template: `
    <app-card className="filters">
      <div class="filter-search"><app-icon name="search" /><app-input placeholder="Buscar por nombre, apellido o DNI" /></div>
      <app-select>
        <option>Todos los servicios</option>
        <option>Cirugía General</option>
      </app-select>
      <app-select>
        <option>{{ wait() ? 'Todas las prioridades' : 'Todos los estados' }}</option>
        <option>Alta</option>
        <option>Media</option>
      </app-select>
      <app-select>
        <option>{{ wait() ? 'Prequirúrgicos' : 'Obra social' }}</option>
        <option>Completos</option>
        <option>Pendientes</option>
      </app-select>
      <app-button variant="secondary">Más filtros</app-button>
    </app-card>
  `,
})
export class FiltersComponent {
  readonly wait = input(false);
}
