import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class MessageService {



  snackBar = inject(MatSnackBar);

  error(message: string, duration = 5000){
    this.snackBar.open(message, "Error",{duration});
  }


  success(message: string, duration  = 5000){
    this.snackBar.open(message, "Success",{duration});
  }

  info(message: string, duration  = 5000){
    this.snackBar.open(message, "INFO",{duration});
  }
}
