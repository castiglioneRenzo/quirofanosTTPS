import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function CalendarModal({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  return <Modal title="Agregar al calendario" onClose={onClose}>
    <span className="eyebrow">CIRUGÍA PROGRAMADA</span>
    <div className="section-heading">Colecistectomía laparoscópica · 30/09 · 08:00 – 10:00</div>
    <p>Agregá el evento al calendario personal del cirujano a cargo.</p>
    <div className="selected-patient"><span className="patient-avatar">MP</span><div><strong>Dr. Martín Pérez</strong><small>martin.perez@hospital.ar</small></div><Badge tone="info">Cuenta asociada</Badge></div>
    <div className="calendar-providers"><Button variant="secondary" icon="calendar">Google Calendar</Button><Button variant="secondary" icon="calendar">Apple Calendar</Button></div>
    <small className="demo-note">Demo: la integración con calendarios estará disponible en una próxima versión.</small>
    <div className="modal-actions"><Button onClick={onDone}>Listo</Button></div>
  </Modal>;
}
