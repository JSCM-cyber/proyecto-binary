import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BinarioComponent } from './binario.component';

const routes: Routes = [
  { path: '', component: BinarioComponent } // 👈 ruta raíz del módulo
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BinarioRoutingModule {}

