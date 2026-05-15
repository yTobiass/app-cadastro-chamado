import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService, Tecnico } from '../services/dados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage {
  tecnicos: Tecnico[] = [];

  constructor(
    private dadosService: DadosService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.tecnicos = this.dadosService.listarTecnicos();
  }

  async excluir(tecnico: Tecnico) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: `Excluir o técnico "${tecnico.nome}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.dadosService.excluirTecnico(tecnico.id);
            this.tecnicos = this.dadosService.listarTecnicos();
          }
        }
      ]
    });
    await alert.present();
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}
