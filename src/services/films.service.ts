import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Film } from '../entities/film';
import { catchError, Observable } from 'rxjs';
import { UsersService } from './users.service';

@Injectable({
  providedIn: 'root'
})
export class FilmsService {
  http = inject(HttpClient);
  usersService = inject(UsersService);
  url = this.usersService.url;

  private getHeader(){
    if (query?.indexTo){
      Options.param
    }
  }

  getFilms(query?: Query): Observable<FilmsResponse> {
    return this.http.get<FilmsResponse>(this.url + "films").pipe(
      catchError(error => this.usersService.errorHandling(error))
    );
  }
}

export interface FilmsResponse {
  items: Film[],
  totalCount: number
}

export class Query {
  constructor(
    public indexFrom?: number,
    public indexTo?: number,
    public search?: string,
    public orderBy?: string,
    public descending?: boolean
  ){}
}