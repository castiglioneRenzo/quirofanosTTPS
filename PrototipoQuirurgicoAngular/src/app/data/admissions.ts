import type { Admission } from '../models';

export const admissions: Admission[] = [
  { date: '30/09/2025 · 07:45', patient: 'María González', description: 'Colecistectomía laparoscópica', service: 'Cirugía General', urgency: 'Alta', status: 'En preparación' },
  { date: '29/09/2025 · 16:20', patient: 'Carlos Fernández', description: 'Hernia discal lumbar', service: 'Traumatología', urgency: 'Media', status: 'Pendiente de evaluación' },
  { date: '29/09/2025 · 10:05', patient: 'Laura Rodríguez', description: 'Miomatosis uterina', service: 'Ginecología', urgency: 'Media', status: 'Programado' },
];
