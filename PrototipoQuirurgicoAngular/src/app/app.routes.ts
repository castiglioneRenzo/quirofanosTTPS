import { Routes } from '@angular/router';
import { ShellComponent } from './layouts';

export const routes: Routes = [
  {
    path: 'login',
    pathMatch: 'full',
    loadComponent: () => import('./features/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'dashboard',
        pathMatch: 'full',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'ingresos/nuevo',
        pathMatch: 'full',
        loadComponent: () => import('./features/admissions/new-admission.component').then((m) => m.NewAdmissionComponent),
      },
      {
        path: 'ingresos',
        pathMatch: 'full',
        loadComponent: () => import('./features/admissions/admissions-list.component').then((m) => m.AdmissionsListComponent),
      },
      {
        path: 'pacientes/nuevo',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/patient-form.component').then((m) => m.PatientFormComponent),
      },
      {
        path: 'pacientes/lista-espera',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/patients-list.component').then((m) => m.PatientsListComponent),
        data: { waiting: true },
      },
      {
        path: 'pacientes/:id/prequirurgicos',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/preop-studies.component').then((m) => m.PreopStudiesComponent),
      },
      {
        path: 'pacientes/:id/cirugias',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/surgery-history.component').then((m) => m.SurgeryHistoryComponent),
      },
      {
        path: 'pacientes/:id/seguimiento/nuevo',
        pathMatch: 'full',
        loadComponent: () => import('./features/follow-up/new-visit.component').then((m) => m.NewVisitComponent),
      },
      {
        path: 'pacientes/:id',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/patient-detail.component').then((m) => m.PatientDetailComponent),
      },
      {
        path: 'pacientes',
        pathMatch: 'full',
        loadComponent: () => import('./features/patients/patients-list.component').then((m) => m.PatientsListComponent),
      },
      {
        path: 'cirugias/nueva',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/surgery-wizard.component').then((m) => m.SurgeryWizardComponent),
        data: { edit: false },
      },
      {
        path: 'cirugias/:id/editar',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/surgery-wizard.component').then((m) => m.SurgeryWizardComponent),
        data: { edit: true },
      },
      {
        path: 'cirugias/:id/evolucion',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/evolution.component').then((m) => m.EvolutionComponent),
      },
      {
        path: 'cirugias/:id/alta',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/discharge.component').then((m) => m.DischargeComponent),
      },
      {
        path: 'cirugias/:id/epicrisis',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/epicrisis.component').then((m) => m.EpicrisisComponent),
      },
      {
        path: 'cirugias/:id',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/surgery-detail.component').then((m) => m.SurgeryDetailComponent),
      },
      {
        path: 'cirugias',
        pathMatch: 'full',
        loadComponent: () => import('./features/surgeries/surgeries-list.component').then((m) => m.SurgeriesListComponent),
      },
      {
        path: 'quirofanos/cronograma',
        pathMatch: 'full',
        loadComponent: () => import('./features/operating-rooms/schedule.component').then((m) => m.ScheduleComponent),
        data: { reserve: false },
      },
      {
        path: 'quirofanos/reservar',
        pathMatch: 'full',
        loadComponent: () => import('./features/operating-rooms/schedule.component').then((m) => m.ScheduleComponent),
        data: { reserve: true },
      },
      {
        path: 'quirofanos',
        pathMatch: 'full',
        loadComponent: () => import('./features/operating-rooms/operating-rooms.component').then((m) => m.OperatingRoomsComponent),
      },
      {
        path: 'seguimiento/internados',
        pathMatch: 'full',
        loadComponent: () => import('./features/follow-up/admitted.component').then((m) => m.AdmittedComponent),
      },
      {
        path: 'seguimiento/ambulatorio',
        pathMatch: 'full',
        loadComponent: () => import('./features/follow-up/ambulatory.component').then((m) => m.AmbulatoryComponent),
      },
      {
        path: 'seguimiento',
        pathMatch: 'full',
        loadComponent: () => import('./features/follow-up/admitted.component').then((m) => m.AdmittedComponent),
      },
      {
        path: 'consultas',
        pathMatch: 'full',
        loadComponent: () => import('./features/search/consultations.component').then((m) => m.ConsultationsComponent),
      },
      {
        path: 'administracion/usuarios/nuevo',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/new-user.component').then((m) => m.NewUserComponent),
      },
      {
        path: 'administracion/usuarios',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/users-list.component').then((m) => m.UsersListComponent),
      },
      {
        path: 'administracion/quirofanos/asignaciones',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/assignments.component').then((m) => m.AssignmentsComponent),
      },
      {
        path: 'administracion',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/admin-home.component').then((m) => m.AdminHomeComponent),
      },
      {
        path: 'administracion/**',
        loadComponent: () => import('./features/admin/entity-catalog.component').then((m) => m.EntityCatalogComponent),
      },
      {
        path: '**',
        loadComponent: () => import('./features/not-found.component').then((m) => m.NotFoundComponent),
      },
    ],
  },
];
