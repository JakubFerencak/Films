import { AfterViewInit, Component, computed, inject, ViewChild, effect } from '@angular/core';
import { MaterialModule } from '../../modules/material.module';
import { UsersService } from '../../services/users.service';
import {rxResource, toSignal} from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { GroupsPipe } from '../../pipes/groups.pipe';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { User } from '../../entities/user';
import { tap } from 'rxjs';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-users',
  imports: [MaterialModule, DatePipe, GroupsPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export default class UsersComponent implements AfterViewInit {

  usersService = inject(UsersService);
  columnsToDisplayS = computed(() => this.usersService.loggedUser()
                        ? ['name','email','lastLogin','active','groups', 'permissions','actions']
                        : ['name','email']);
  dataSource = new MatTableDataSource<User>();
  users = toSignal(this.usersService.getUsers());
  @ViewChild(MatPaginator) paginator?: MatPaginator;
  @ViewChild(MatSort) sort?: MatSort;

  constructor() {
    effect(() => this.dataSource.data = this.users() || []);
  }

  onFilter(event:any) {
    this.dataSource.filter = (event.target.value as string).toLowerCase();
  }

  ngAfterViewInit(): void {
    if (this.paginator && this.sort) {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    }
    const groupsPipe = new GroupsPipe();
    this.dataSource.sortingDataAccessor = (user: User, col: string): string | number => {
      switch(col) {
        case 'name': return user.name;
        case 'email': return user.email;
        case 'groups': return groupsPipe.transform(user.groups);
        case 'permissions': return groupsPipe.transform(user.groups,'perms').length;
      }
      return '';
    }
  }
}
