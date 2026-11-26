import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LogoComponent } from '../../layouts';
import { ButtonComponent, CheckComponent, IconComponent, InputComponent } from '../../shared/ui';

@Component({
  selector: 'app-login',
  imports: [LogoComponent, ButtonComponent, CheckComponent, IconComponent, InputComponent],
  template: `
    <div class="login-page">
      <div class="login-brand">
        <app-logo />
        <div class="login-message">
          <span class="login-kicker">CUIDADO QUE CONECTA</span>
          <div class="login-display">Cada decisión clínica,<br />más clara y a tiempo.</div>
          <p>Una plataforma diseñada para acompañar a los equipos de salud en todo el circuito quirúrgico.</p>
          <div class="login-stat">
            <span><strong>24</strong><small>Pacientes en espera</small></span>
            <span><strong>8</strong><small>Cirugías hoy</small></span>
            <span><strong>4</strong><small>Quirófanos activos</small></span>
          </div>
        </div>
        <small class="login-footer">Hospital Rossi · Red asistencial</small>
      </div>
      <div class="login-form-wrap">
        <div class="login-form">
          <span class="mobile-logo"><app-logo /></span>
          <span class="eyebrow">BIENVENIDO</span>
          <div class="login-title">Gestión Quirúrgica</div>
          <p>Ingresá con tus credenciales institucionales.</p>
          @if (error()) {
            <div class="login-error">No pudimos iniciar sesión. Revisá tus datos e intentá nuevamente.</div>
          }
          <app-input label="Email institucional" placeholder="nombre@hospital.ar" type="email" />
          <app-input label="Contraseña" placeholder="Ingresá tu contraseña" type="password" />
          <div class="login-options">
            <app-check label="Recordarme" />
            <span class="link">¿Olvidaste tu contraseña?</span>
          </div>
          <app-button className="login-button" (clicked)="go()">Ingresar <app-icon name="arrow" /></app-button>
          <app-button variant="ghost" className="error-demo" (clicked)="toggleError()">
            Ver estado de error
          </app-button>
          <small>Al ingresar aceptás las políticas de seguridad y privacidad institucional.</small>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  protected readonly error = signal(false);
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/dashboard');
  }

  protected toggleError(): void {
    this.error.update((current) => !current);
  }
}
