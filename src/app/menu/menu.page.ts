import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage {
  constructor(private router: Router) {}

  navegar(rota: string) {
    this.router.navigate(['/' + rota]);
  }

  sair() {
    this.router.navigate(['/home']);
  }
}
