import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DadosService, Chamado } from '../services/dados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage {
  chamados: Chamado[] = [];

  constructor(private dadosService: DadosService, private router: Router) {}

  ionViewWillEnter() {
    this.chamados = this.dadosService.listarChamados();
  }

  get total() { return this.chamados.length; }
  get totalTecnicos() { return this.dadosService.listarTecnicos().length; }

  count(campo: keyof Chamado, valor: string): number {
    return this.chamados.filter(c => c[campo] === valor).length;
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}
