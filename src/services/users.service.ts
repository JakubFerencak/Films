import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, EMPTY, map, Observable, tap } from 'rxjs';
import { Auth } from '../entities/auth';
import {environment} from '../environments/environment';
import { MessageService } from 'kasv2024jf-message';
import { Router } from '@angular/router';
import { User } from '../entities/user';

export const DEFAULT_NAVIGATE_AFTER_LOGIN = "/users";

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  navigateAfterLogin = DEFAULT_NAVIGATE_AFTER_LOGIN;
  url = environment.restServerUrl;
  loggedUser = signal(this.username);

  constructor(private http: HttpClient, 
              private messageService: MessageService,
              private router: Router
            ) { }

  get token(): string {
    return localStorage.getItem('filmToken') || '';
  }

  set token(value: string) {
    if (value) {
      localStorage.setItem('filmToken', value);
    } else {
      localStorage.removeItem('filmToken');
    }
  }

  get username(): string {
    return localStorage.getItem('filmUsername') || '';
  }

  set username(value: string) {
    if (value) {
      localStorage.setItem('filmUsername', value);
    } else {
      localStorage.removeItem('filmUsername');
    }
    this.loggedUser.set(value);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url + "users/" + this.token).pipe(
      map(jsonUsers => jsonUsers.map(ju => User.clone(ju))),
      catchError(error => this.errorHandling(error))
    )
  }

  /** returns url to navigate to */
  login(auth: Auth): Observable<string> {
    return this.http.post(this.url + 'login', auth, {responseType: 'text'}).pipe(
      map(token => {
        this.token = token;
        this.username = auth.name;
        this.messageService.success("User " + auth.name + " was logged in");
        return this.navigateAfterLogin;
      }),
      catchError(error => this.errorHandling(error))
    );
  }

  logout(): Observable<void> {
    return this.http.get<void>(this.url + 'logout/' + this.token).pipe(
      tap(() => {
        this.token = '';
        this.username = '';  
        this.messageService.success("User logged out");  
      }),
      catchError(err => this.errorHandling(err))
    );
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(this.url + 'register', user).pipe(
      map(jsonUser => User.clone(jsonUser)),
      tap(user => this.messageService.success("Registration successfull, please log in!")),
      catchError(err => this.errorHandling(err))
    );
  }

  // returns conflicting fields - one of: [], ['name'], ['email'], ['name', 'email']
  userConflicts(user: User): Observable<string[]> {
    return this.http.post<string[]>(this.url + 'user-conflicts', user).pipe(
      catchError(err => this.errorHandling(err))
    );
  }

  errorHandling(err: any):Observable<never> {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        this.messageService.error("Server not accessible");
        return EMPTY;
      }
      if (err.status >= 400 && err.status < 500) {
        const msg = err.error.errorMessage || JSON.parse(err.error).errorMessage;
        if (msg === "unknown token") {
          this.token = '';
          this.username = ''; 
          this.messageService.error("Session lost, please log in again");
          this.router.navigateByUrl("/login");
          return EMPTY;
        }
        this.messageService.error(msg);
        return EMPTY;
      }
      // status >= 500
      this.messageService.error("Server error, see log for details");
    }
    console.error(err);
    return EMPTY;
  }
}
