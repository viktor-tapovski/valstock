import { Component, OnInit } from '@angular/core';
import { LoginAuth, UserAuthService } from '../../services/user-auth.service';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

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
        // SECURITY NOTE: In a production environment, authentication should be handled
        // server-side with proper password hashing and secure token management.
        // Client-side credential validation is insecure and should never be used.
        // This is a demo application - implement proper backend authentication.
        
        // Reset error messages
        this.usernameError = '';
        this.passwordError = '';
        
        // Validate form fields
        let isValid = true;
        
        if (!this.formControl.username.valid) {
            this.formControl.username.setErrors({ empty: true });
            if (this.formControl.username.value.length === 0) {
                this.usernameError = 'Username cannot be empty!';
            } else {
                this.usernameError = 'There is something wrong!';
            }
            isValid = false;
        }
        
        if (!this.formControl.password.valid) {
            this.formControl.password.setErrors({ empty: true });
            if (this.formControl.password.value.length === 0) {
                this.passwordError = 'Password cannot be empty!';
            } else {
                this.passwordError = 'There is something wrong!';
            }
            isValid = false;
        }
        
        // If form is valid, proceed with demo login
        if (isValid) {
            // For demo purposes only - replace with actual API authentication
            this.message = 'Login successful';
            this.authService.login(this.formControl.username.value);
        }
    }

    get formControl(): {
        [key: string]: AbstractControl;
    } {
        return this.loginForm.controls;
    }
}
