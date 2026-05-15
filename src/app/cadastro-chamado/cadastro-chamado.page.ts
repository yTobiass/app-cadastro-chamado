import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService, Tecnico } from '../services/dados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage {
  solicitante = '';
  setor = '';
  titulo = '';
  descricao = '';
  prioridade = '';
  dataAbertura = new Date().toISOString().split('T')[0];
  tecnico = '';
  tecnicos: Tecnico[] = [];
  erro = '';

  prioridades = ['Baixa', 'Média', 'Alta', 'Urgente'];

  constructor(
    private dadosService: DadosService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.tecnicos = this.dadosService.listarTecnicos().filter(t => t.situacao === 'Ativo');
  }

  async salvar() {
    if (!this.solicitante.trim() || !this.titulo.trim() || !this.descricao.trim() || !this.prioridade || !this.tecnico) {
      this.erro = 'Preencha todos os campos obrigatórios (*).';
      return;
    }
    this.dadosService.adicionarChamado({
      solicitante: this.solicitante,
      setor: this.setor,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade as any,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnico,
      status: 'Aberto',
      observacao: ''
    });
    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Chamado cadastrado com sucesso!',
      buttons: [{ text: 'OK', handler: () => this.router.navigate(['/lista-chamados']) }]
    });
    await alert.present();
  }

  voltar() {
    this.router.navigate(['/menu']);
  }

  irParaCadastroTecnico() {
    this.router.navigate(['/cadastro-tecnico']);
  }
}
