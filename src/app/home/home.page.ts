import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  usuario = '';
  senha = '';
  erro = '';

  constructor(private router: Router) {}

  login() {
    if (!this.usuario.trim() || !this.senha.trim()) {
      this.erro = 'Usuário e senha são obrigatórios.';
      return;
    }
    this.erro = '';
    this.router.navigate(['/menu']);
  }
}
