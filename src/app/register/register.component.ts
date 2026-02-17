import { Component, inject } from '@angular/core';
import { MaterialModule } from '../../modules/material.module';
import { FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators, AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { User } from '../../entities/user';
import { Router } from '@angular/router';
import { zxcvbn, zxcvbnOptions } from '@zxcvbn-ts/core'
import * as zxcvbnCommonPackage from '@zxcvbn-ts/language-common'
import * as zxcvbnEnPackage from '@zxcvbn-ts/language-en'
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  hide = true;
  usersService = inject(UsersService);
  router = inject(Router);
  options = {
    translations: zxcvbnEnPackage.translations,
    graphs: zxcvbnCommonPackage.adjacencyGraphs,
    dictionary: {
      ...zxcvbnCommonPackage.dictionary,
      ...zxcvbnEnPackage.dictionary,
    },
  }
  passwordStrength = 'Enter password';

  constructor(){
    zxcvbnOptions.setOptions(this.options);
  }

  passwordValidator = (control: AbstractControl): null | ValidationErrors => {
    const pass = control.value;
    const analysis = zxcvbn(pass);
    const resultText = "Password strength " + analysis.score + " of 4, crackable in " + analysis.crackTimesDisplay.offlineSlowHashing1e4PerSecond;
    if (analysis.score < 3) {
      return {strength: resultText};
    }
    this.passwordStrength = resultText;
    return null;
  }

  registerModel = new FormGroup({
    username: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
      asyncValidators: this.conflictValidator('username')
    }),
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern("^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]{2,}$")], this.conflictValidator('email')),
    password: new FormControl('', [Validators.required, this.passwordValidator]),
    password2: new FormControl(''),
  }, this.passwordsEqualValidator);

  passwordsEqualValidator(control: AbstractControl): null | ValidationErrors {
    const pass1 = control.get('password')?.value;
    const pass2model = control.get('password2');
    const pass2 = pass2model?.value;
    if (pass1 === pass2) {
      pass2model?.setErrors(null);  
      return null;
    }
    const result = {differentPasswords: "Passwords are different"};
    pass2model?.setErrors(result);
    return result;
  }

  conflictValidator(field: string): AsyncValidatorFn {
    return (control: AbstractControl): Observable<null | ValidationErrors> => {
      debugger;
      const name = field === 'username' ? control.value: '';
      const email = field === 'email' ? control.value: '';
      
      const user = new User(name, email);
      return this.usersService.userConflicts(user).pipe(
        map(conflictsArray => {
          if (conflictsArray.length == 0) 
            return null;
          return {serverConflict: field + " already present on server"}
        })
      );
    } 
  }

  onSubmit() {
    const user = User.newUser(this.username.value, 
                          this.email.value,
                          this.password.value);
    this.usersService.register(user).subscribe(savedUser => {
      this.router.navigateByUrl("/login");
    });
  }

  printError(error: ValidationErrors | null) {
    return JSON.stringify(error);
  }

  get username():FormControl<string> {
    return this.registerModel.get('username') as FormControl;
  }
  get email():FormControl<string> {
    return this.registerModel.get('email') as FormControl;
  }
  get password():FormControl<string> {
    return this.registerModel.get('password') as FormControl;
  }
  get password2():FormControl<string> {
    return this.registerModel.get('password2') as FormControl;
  }
}
