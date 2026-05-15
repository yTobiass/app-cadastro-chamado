import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService, Chamado } from '../services/dados.service';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: false,
})
export class AtualizarStatusPage {
  chamado: Chamado | undefined;
  novoStatus = '';
  observacao = '';
  statusOptions = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dadosService: DadosService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.dadosService.buscarChamado(id);
    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.observacao = this.chamado.observacao;
    }
  }

  async salvar() {
    if (!this.novoStatus) {
      const alert = await this.alertCtrl.create({
        header: 'Atenção',
        message: 'Selecione um status.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }
    this.dadosService.atualizarStatus(this.chamado!.id, this.novoStatus, this.observacao);
    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Status atualizado com sucesso!',
      buttons: [{ text: 'OK', handler: () => this.router.navigate(['/lista-chamados']) }]
    });
    await alert.present();
  }

  voltar() {
    this.router.navigate(['/detalhes-chamado', this.chamado?.id]);
  }
}
