import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DadosService } from '../services/dados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage {
  nome = '';
  especialidade = '';
  contato = '';
  situacao = 'Ativo';
  erro = '';

  especialidades = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];

  constructor(
    private dadosService: DadosService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async salvar() {
    if (!this.nome.trim() || !this.especialidade || !this.contato.trim()) {
      this.erro = 'Preencha todos os campos obrigatórios (*).';
      return;
    }
    this.dadosService.adicionarTecnico({
      nome: this.nome,
      especialidade: this.especialidade,
      contato: this.contato,
      situacao: this.situacao as 'Ativo' | 'Inativo'
    });
    const alert = await this.alertCtrl.create({
      header: 'Sucesso',
      message: 'Técnico cadastrado com sucesso!',
      buttons: [{ text: 'OK', handler: () => this.router.navigate(['/lista-tecnicos']) }]
    });
    await alert.present();
  }

  voltar() {
    this.router.navigate(['/menu']);
  }
}
