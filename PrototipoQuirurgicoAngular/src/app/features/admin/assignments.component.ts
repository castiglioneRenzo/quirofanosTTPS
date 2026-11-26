import { Component, signal } from '@angular/core';
import {
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  InputComponent,
  ModalComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  SelectComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-assignments',
  imports: [
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    InputComponent,
    ModalComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    SelectComponent,
  ],
  template: `
    <app-crumb [items]="['Administración', 'Quirófanos', 'Asignaciones']" />
    <app-page-header
      title="Asignación de quirófanos"
      subtitle="Bloques semanales por servicio y especialidad."
    >
      <ng-template #actions>
        <app-button (clicked)="open()">Editar asignación</app-button>
      </ng-template>
    </app-page-header>
    <div class="assignment-grid">
      @for (room of rooms; track room; let roomIndex = $index) {
        <app-card>
          <app-section-title
            [title]="room"
            [subtitle]="roomIndex === 0 ? 'Cirugía general' : 'Uso multidisciplinario'"
          />
          @for (day of days; track day; let dayIndex = $index) {
            <div class="assignment">
              <strong>{{ day }}</strong>
              <div>
                <span>08:00 – {{ dayIndex % 2 ? '14:00' : '12:00' }}</span>
                <small>{{ roomIndex % 2 ? 'Traumatología' : 'Cirugía General' }}</small>
              </div>
              @if (dayIndex % 2 === 0) {
                <div><span>12:00 – 18:00</span><small>Oftalmología</small></div>
              }
            </div>
          }
        </app-card>
      }
    </div>
    @if (modal()) {
      <app-modal title="Editar asignación" (closed)="close()">
        <div class="form-grid">
          <app-select label="Quirófano">
            <option>Quirófano 1</option>
          </app-select>
          <app-select label="Día">
            <option>Lunes</option>
          </app-select>
          <app-input label="Hora inicio" type="time" />
          <app-input label="Hora fin" type="time" />
          <app-select label="Servicio">
            <option>Cirugía General</option>
          </app-select>
          <app-select label="Especialidad">
            <option>Cirugía General</option>
          </app-select>
        </div>
        <div class="modal-actions">
          <app-button variant="secondary" (clicked)="close()">Cancelar</app-button>
          <app-button (clicked)="close()">Guardar</app-button>
        </div>
      </app-modal>
    }
  `,
})
export class AssignmentsComponent {
  protected readonly rooms = ['Quirófano 1', 'Quirófano 2', 'Quirófano 3', 'Quirófano 4'];
  protected readonly days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  protected readonly modal = signal(false);

  protected open(): void {
    this.modal.set(true);
  }

  protected close(): void {
    this.modal.set(false);
  }
}
