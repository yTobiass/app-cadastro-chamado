import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ListaTecnicosPageRoutingModule } from './lista-tecnicos-routing.module';
import { ListaTecnicosPage } from './lista-tecnicos.page';

@NgModule({
  imports: [CommonModule, IonicModule, ListaTecnicosPageRoutingModule],
  declarations: [ListaTecnicosPage]
})
export class ListaTecnicosPageModule {}
