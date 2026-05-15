import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DetalhesChamadoPageRoutingModule } from './detalhes-chamado-routing.module';
import { DetalhesChamadoPage } from './detalhes-chamado.page';

@NgModule({
  imports: [CommonModule, IonicModule, DetalhesChamadoPageRoutingModule],
  declarations: [DetalhesChamadoPage]
})
export class DetalhesChamadoPageModule {}
