import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService, Chamado } from '../services/dados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage {
  chamado: Chamado | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dadosService: DadosService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.dadosService.buscarChamado(id);
  }

  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  async excluir() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Deseja excluir este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.dadosService.excluirChamado(this.chamado!.id);
            this.router.navigate(['/lista-chamados']);
          }
        }
      ]
    });
    await alert.present();
  }

  voltar() {
    this.router.navigate(['/lista-chamados']);
  }
}
