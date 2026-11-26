import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function DeleteSurgeryModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  return <Modal title="¿Eliminar cirugía?" onClose={onClose}>
    <p>Esta acción quitará la cirugía seleccionada del listado. Podés confirmarla o cancelar.</p>
    <div className="modal-actions"><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button variant="danger" icon="trash" onClick={onConfirm}>Eliminar</Button></div>
  </Modal>;
}
