import { Injectable, RendererFactory2 } from '@angular/core';
import { Router } from '@angular/router';

export interface LoginAuth {
    username: string;
    password: string;
}

@Injectable()
export class UserAuthService {
    private timeoutInMiliseconds = 180000;
    private timeoutId: number;

    constructor(private router: Router, private rendererFactory: RendererFactory2) {
        this.initializeEventListener();
    }

    login(tokenValue: string): void {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('token', tokenValue);
        this.router.navigate(['']);
    }

    logout(): void {
        sessionStorage.setItem('isLoggedIn', 'false');
        sessionStorage.removeItem('token');
        this.router.navigate(['/login']);
    }

    initializeEventListener(): void {
        const activityEvents = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'keypress', 'touchmove'];
        activityEvents.forEach((eventName) => {
            document.addEventListener(eventName, this.resetTimeout, false);
        });
        this.startTimeout();
    }

    startTimeout(): void {
        this.timeoutId = window.setTimeout(() => {
            if (this.timeoutId) {
                this.logout();
            }
        }, this.timeoutInMiliseconds);
    }

    resetTimeout(): void {
        if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
            this.initializeEventListener();
        }
    }

    get isUserLoggedIn(): boolean {
        return JSON.parse(sessionStorage.getItem('isLoggedIn')!);
    }
}
