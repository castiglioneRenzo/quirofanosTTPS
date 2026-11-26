import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table } from "@/components/ui/Table";
import { Crumb } from "@/components/ui/Crumb";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { PatientLink } from "@/components/common/PatientLink";
import { admissions } from "@/data/admissions";
import { navigate } from "@/router/useLocation";

export function AdmissionsList() {
  return <>
    <Crumb items={["Ingresos"]} />
    <PageHeader title="Ingresos" subtitle="Registrá y consultá los ingresos de pacientes al circuito quirúrgico." actions={<Button icon="plus" onClick={() => navigate("/ingresos/nuevo")}>Registrar ingreso</Button>} />
    <Card>
      <SectionTitle title="Ingresos recientes" subtitle="Últimos pacientes incorporados al circuito quirúrgico." />
      <Table headers={["Fecha de registro", "Paciente", "Descripción", "Especialidad", "Urgencia", "Estado", ""]} rows={admissions.map((entry) => [
        entry.date,
        <PatientLink name={entry.patient} />,
        entry.description,
        entry.service,
        <Badge tone={entry.urgency === "Alta" ? "danger" : "warning"}>{entry.urgency}</Badge>,
        <Badge tone="info">{entry.status}</Badge>,
        <Button variant="ghost">Ver detalle <Icon name="arrow" size={14} /></Button>,
      ])} />
    </Card>
  </>;
}
