import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProductosListComponent } from './productos/productos-list/productos-list.component';
import { ProductoFormComponent } from './productos/producto-form/producto-form.component';
import { CategoriasListComponent } from './categorias/categorias-list/categorias-list.component';
import { CategoriaFormComponent } from './categorias/categoria-form/categoria-form.component';
import { UsuariosListComponent } from './usuarios/usuarios-list/usuarios-list.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'productos', component: ProductosListComponent, canActivate: [authGuard] },
  { path: 'productos/nuevo', component: ProductoFormComponent, canActivate: [roleGuard] },
  { path: 'productos/editar/:id', component: ProductoFormComponent, canActivate: [roleGuard] },
  { path: 'categorias', component: CategoriasListComponent, canActivate: [authGuard] },
  { path: 'categorias/nueva', component: CategoriaFormComponent, canActivate: [roleGuard] },
  { path: 'categorias/editar/:id', component: CategoriaFormComponent, canActivate: [roleGuard] },
  { path: 'usuarios', component: UsuariosListComponent, canActivate: [roleGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];