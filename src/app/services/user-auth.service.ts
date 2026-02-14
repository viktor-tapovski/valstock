import { Injectable, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService, NotificationType } from './notification.service';

export interface LoginAuth {
    username: string;
    password: string;
}

@Injectable()
export class UserAuthService implements OnDestroy {
    private timeoutInMiliseconds = 180000;
    private timeoutId: number;

    constructor(private router: Router, private notificationService: NotificationService) {
        this.initializeEventListener();
    }

    ngOnDestroy(): void {
        this.resetTimeout();
    }

    login(tokenValue: string): void {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('token', tokenValue);
        this.router.navigate(['']);
        this.notificationService.showNotificationMessage('You are logged in', NotificationType.Success);
    }

    logout(): void {
        sessionStorage.setItem('isLoggedIn', 'false');
        sessionStorage.removeItem('token');
        this.router.navigate(['/login']);
        this.notificationService.showNotificationMessage('You have been logged out', NotificationType.Warning);
    }

    initializeEventListener(): void {
        const activityEvents = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'keypress', 'touchmove'];
        activityEvents.forEach((eventName) => {
            document.addEventListener(eventName, () => {}, false);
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
        window.clearTimeout(this.timeoutId);
        this.initializeEventListener();
    }

    get isUserLoggedIn(): boolean {
        const loginStatus = sessionStorage.getItem('isLoggedIn');
        if (loginStatus === null || loginStatus === undefined) {
            return false;
        }
        try {
            return JSON.parse(loginStatus);
        } catch (e) {
            // Invalid JSON in sessionStorage, treat as not logged in
            return false;
        }
    }
}
