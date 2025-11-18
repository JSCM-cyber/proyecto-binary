import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 👈 IMPORTANTE
import { BinarioRoutingModule } from './binario-routing.module';
import { BinarioComponent } from './binario.component';

@NgModule({
  declarations: [BinarioComponent],
  imports: [
    CommonModule,
    FormsModule,           // 👈 AGREGA ESTO AQUÍ
    BinarioRoutingModule
  ]
})
export class BinarioModule {}





