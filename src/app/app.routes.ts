import { Routes } from '@angular/router';
import { ProjekatTabela } from './components/projekat-tabela/projekat-tabela';
import { ProjekatDetalji } from './components/projekat-detalji/projekat-detalji';
import { ZadatakTabela } from './components/zadatak-tabela/zadatak-tabela';
import { LoginForma } from './components/login-forma/login-forma';
import { rolesGuard } from './guards/roles-guard';

export const routes: Routes = [
    {path : 'login', component : LoginForma},
    {path : 'projekti', component : ProjekatTabela, canActivate : [rolesGuard]},
    {path : 'detalji/:id', component : ProjekatDetalji, canActivate : [rolesGuard]},
    {path : 'zadaci', component : ZadatakTabela, canActivate : [rolesGuard]},
    {path : '', redirectTo: '/login', pathMatch : "full"}
];
