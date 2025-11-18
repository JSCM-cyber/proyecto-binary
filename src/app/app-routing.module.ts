import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: 'binario', loadChildren: () => import('./binario/binario.module').then(m => m.BinarioModule) },
  { path: '', redirectTo: '/binario', pathMatch: 'full' },
  { path: '**', redirectTo: '/binario' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }





