import { Component, OnInit } from '@angular/core';
import { LoginAuth, UserAuthService } from '../../services/user-auth.service';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

const model: LoginAuth = { username: 'admin', password: 'admin@123' };

@Component({
    selector: 'val-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
    message: string;
    returnUrl = '';
    loginForm: FormGroup;
    isUserLoggedIn = false;
    usernameError: string;
    passwordError: string;
    constructor(private formBuilder: FormBuilder, private authService: UserAuthService) {}

    ngOnInit(): void {
        this.initiateLogin();
    }

    initiateLogin(): void {
        this.loginForm = this.formBuilder.group({
            username: new FormControl('', Validators.required),
            password: new FormControl('', Validators.required),
        });
        if (this.authService.isUserLoggedIn) {
            this.authService.logout();
        }
    }

    login(): void {
        if (this.formControl.username.value === model.username && this.formControl.password.value === model.password) {
            this.message = 'Login successful';
            this.authService.login(this.formControl.username.value);
        }
        if (!this.formControl.username.valid) {
            this.formControl.password.setErrors({ empty: true });
            if (this.formControl.username.value.length === 0) {
                this.usernameError = 'Username cannot be empty!';
            } else {
                this.usernameError = 'There is something wrong!';
            }
        }
        if (!this.formControl.password.valid) {
            this.formControl.password.setErrors({ empty: true });
            if (this.formControl.password.value.length === 0) {
                this.passwordError = 'Password cannot be empty!';
            } else {
                this.passwordError = 'There is something wrong!';
            }
        }
    }

    get formControl(): {
        [key: string]: AbstractControl;
    } {
        return this.loginForm.controls;
    }
}
