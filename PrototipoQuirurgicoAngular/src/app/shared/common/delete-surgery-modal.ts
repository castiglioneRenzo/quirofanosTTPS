import { Component, output } from '@angular/core';
import { ButtonComponent, ModalComponent } from '../ui';

@Component({
  selector: 'app-delete-surgery-modal',
  imports: [ButtonComponent, ModalComponent],
  template: `
    <app-modal title="¿Eliminar cirugía?" (closed)="closed.emit()">
      <p>Esta acción quitará la cirugía seleccionada del listado. Podés confirmarla o cancelar.</p>
      <div class="modal-actions">
        <app-button variant="secondary" (clicked)="closed.emit()">Cancelar</app-button>
        <app-button variant="danger" icon="trash" (clicked)="confirmed.emit()">Eliminar</app-button>
      </div>
    </app-modal>
  `,
})
export class DeleteSurgeryModalComponent {
  readonly closed = output<void>();
  readonly confirmed = output<void>();
}
