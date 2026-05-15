import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DadosService, Chamado } from '../services/dados.service';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  standalone: false,
})
export class ListaChamadosPage {
  chamados: Chamado[] = [];

  constructor(private dadosService: DadosService, private router: Router) {}

  ionViewWillEnter() {
    this.chamados = this.dadosService.listarChamados();
  }

  verDetalhes(id: number) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  corPrioridade(prioridade: string): string {
    const mapa: Record<string, string> = { Baixa: 'success', Média: 'warning', Alta: 'danger', Urgente: 'dark' };
    return mapa[prioridade] || 'medium';
  }

  corStatus(status: string): string {
    const mapa: Record<string, string> = {
      'Aberto': 'primary',
      'Em atendimento': 'warning',
      'Concluído': 'success',
      'Cancelado': 'medium'
    };
    return mapa[status] || 'medium';
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}
