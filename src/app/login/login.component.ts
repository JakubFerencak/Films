import { Component, inject } from '@angular/core';
import { Auth } from '../../entities/auth';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../modules/material.module';
import { UsersService } from '../../services/users.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [MaterialModule,FormsModule],  
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usersService = inject(UsersService);
  router = inject(Router);
  hide = true;
  auth = new Auth("Peter", "sovy");

  login() {
   this.usersService.login(this.auth)
   .subscribe(navigateToUrl => this.router.navigateByUrl(navigateToUrl));
  }
}
