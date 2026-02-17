import { Component, inject } from '@angular/core';
import { MaterialModule } from '../../modules/material.module';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-navbar',
  imports: [MaterialModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  usersService = inject(UsersService);
  router = inject(Router);
  username = this.usersService.loggedUser;


  logout() {
    this.usersService.logout().subscribe(() => {
      this.router.navigateByUrl("/login");
    });
  }
}
