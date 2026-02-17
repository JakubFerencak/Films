import { Component, computed, inject } from '@angular/core';
import { FilmsService } from '../../services/films.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { MaterialModule } from '../../modules/material.module';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-films',
  imports: [MaterialModule],
  templateUrl: './films.component.html',
  styleUrl: './films.component.css'
})
export class FilmsComponent {
  usersService = inject(UsersService);
  filmsService = inject(FilmsService);
  filmsResponseS = toSignal(this.filmsService.getFilms());
  filmsS = computed(() => this.filmsResponseS()?.items || []);

  columnsToDisplayS = computed(() => this.usersService.loggedUser()
  ? ['id','nazov','rok','actions']
  : ['id','nazov','rok']);

  onFilter(event:any) {
  }
}
