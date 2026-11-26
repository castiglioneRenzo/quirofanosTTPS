import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Crumb } from "@/components/ui/Crumb";
import { FormCard } from "@/components/ui/FormCard";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { navigate } from "@/router/useLocation";

export function NewAdmission() {
  const [patientMode, setPatientMode] = useState<"search" | "new">("search");
  const [patient, setPatient] = useState("María González");
  const [saved, setSaved] = useState(false);

  if (saved) {
    return <>
      <Crumb items={["Ingresos", "Nuevo ingreso"]} />
      <Card className="success-panel">
        <span className="success-check"><Icon name="check" size={24} /></span>
        <div><div className="page-title">Ingreso registrado correctamente</div><p>El ingreso de {patient} fue incorporado al circuito quirúrgico.</p></div>
        <div className="header-actions"><Button variant="secondary" onClick={() => navigate("/ingresos")}>Ver ingresos</Button><Button onClick={() => { setSaved(false); setPatientMode("search"); }}>Registrar otro ingreso</Button></div>
      </Card>
    </>;
  }

  return <>
    <Crumb items={["Ingresos", "Nuevo ingreso"]} />
    <PageHeader title="Registrar ingreso" subtitle="Buscá un paciente existente o cargá sus datos para continuar con el ingreso." />
    <FormCard title="1. Identificar paciente" subtitle="El ingreso debe quedar asociado a un paciente." number="01">
      <div className="choice-tabs">
        <button className={patientMode === "search" ? "choice active" : "choice"} onClick={() => setPatientMode("search")}><Icon name="search" /><span><strong>Paciente existente</strong><small>Buscar en el padrón</small></span></button>
        <button className={patientMode === "new" ? "choice active" : "choice"} onClick={() => setPatientMode("new")}><Icon name="plus" /><span><strong>Nuevo paciente</strong><small>Cargar datos personales</small></span></button>
      </div>
      {patientMode === "search" ? <div className="patient-search-result"><Input label="Buscar por nombre, apellido o DNI" value={patient} onChange={setPatient} placeholder="Ej. María González" /><div className="selected-patient"><span className="patient-avatar blue">MG</span><div><strong>María González</strong><small>DNI 28.456.789 · 42 años · OSDE 210</small></div><Badge tone="success">Paciente encontrado</Badge></div></div> : <div className="form-grid"><Input label="Apellido" placeholder="Ej. González" /><Input label="Nombres" placeholder="Ej. María Elena" /><Input label="DNI" placeholder="00.000.000" /><Input label="Fecha de nacimiento" type="date" /><Input label="Teléfono" placeholder="+54 11 0000 0000" /><Select label="Obra social"><option>Seleccionar cobertura</option><option>OSDE</option><option>IOMA</option><option>PAMI</option></Select></div>}
    </FormCard>
    <FormCard title="2. Datos del ingreso" subtitle="Completá la información clínica y administrativa de la admisión." number="02">
      <div className="form-grid">
        <Input label="Fecha de registro" type="date" value="2025-09-30" />
        <Input label="Contacto" placeholder="Nombre y teléfono de contacto" />
        <Select label="Especialidad"><option>Cirugía General</option><option>Traumatología</option><option>Ginecología</option><option>Urología</option></Select>
        <Textarea label="Diagnóstico" placeholder="Descripción del diagnóstico..." />
        <Select label="Grado de urgencia"><option>Seleccionar urgencia</option><option>Emergencia</option><option>Urgente</option><option>Programado</option></Select>
        <Select label="Riesgo quirúrgico"><option>Seleccionar riesgo</option><option>ASA I</option><option>ASA II</option><option>ASA III</option><option>ASA IV</option></Select>
        <Select label="Cirujano tratante"><option>Dr. Martín Pérez</option><option>Dra. Lucía Ruiz</option><option>Dr. Pablo Romero</option></Select>
        <Textarea label="Descripción" placeholder="Motivo y detalle del ingreso..." />
        <Textarea label="Comentarios" placeholder="Observaciones adicionales..." />
      </div>
    </FormCard>
    <div className="form-actions"><Button variant="secondary" onClick={() => navigate("/ingresos")}>Cancelar</Button><Button icon="check" onClick={() => setSaved(true)}>Registrar ingreso</Button></div>
  </>;
}
