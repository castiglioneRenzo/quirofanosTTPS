import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { FiltersComponent } from '../../shared/common';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  PageHeaderComponent,
  TableComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-entity-catalog',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    FiltersComponent,
    PageHeaderComponent,
    TableComponent,
  ],
  template: `
    <app-crumb [items]="['Administración', title()]" />
    <app-page-header
      [title]="title()"
      [subtitle]="'Administrá el catálogo de ' + title().toLowerCase() + ' del sistema.'"
    >
      <ng-template #actions>
        <app-button icon="plus">Nuevo registro</app-button>
      </ng-template>
    </app-page-header>
    <app-filters />
    <app-card>
      <app-table [headers]="headers">
        <ng-template #body>
          <tr>
            <td>{{ title() }} principal</td>
            <td>Registro predeterminado del sistema</td>
            <td><app-badge tone="success">Activo</app-badge></td>
            <td>28/09/2025</td>
            <td><app-button variant="ghost">Editar</app-button></td>
          </tr>
          <tr>
            <td>{{ title() }} secundario</td>
            <td>Configuración para uso general</td>
            <td><app-badge tone="success">Activo</app-badge></td>
            <td>15/09/2025</td>
            <td><app-button variant="ghost">Editar</app-button></td>
          </tr>
          <tr>
            <td>{{ title() }} histórico</td>
            <td>Registro conservado como referencia</td>
            <td><app-badge tone="neutral">Inactivo</app-badge></td>
            <td>02/08/2025</td>
            <td><app-button variant="ghost">Editar</app-button></td>
          </tr>
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class EntityCatalogComponent {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly title = computed(() => {
    const slug = this.url().split('/').filter(Boolean).pop() ?? 'entidades';
    return slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  });
  protected readonly headers = [
    'Registro',
    'Descripción',
    'Estado',
    'Última actualización',
    'Acciones',
  ];
}
