import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {path: 'users', loadComponent: () => import('./users/users.component')},
    {path: 'register', loadComponent: () => import('./register/register.component')
        .then(component => component.RegisterComponent)},
    {path:'',pathMatch:'full',redirectTo:'/login'}
];
