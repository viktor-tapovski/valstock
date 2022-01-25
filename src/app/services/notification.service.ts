import { Injectable, OnDestroy } from '@angular/core';
import { Subject, Subscription } from 'rxjs';

export enum NotificationType {
    Error = 'error',
    Warning = 'warning',
    Success = 'success',
}

export interface Notification {
    message: string;
    type: NotificationType;
}

@Injectable({
    providedIn: 'root',
})
export class NotificationService implements OnDestroy {
    notification = new Subject();

    ngOnDestroy(): void {
        this.notification.unsubscribe();
    }

    showNotificationMessage(message: string, type: NotificationType): void {
        if (message && type) {
            const notification = { message, type } as Notification;
            this.notification.next(notification);
            setInterval(() => {
                this.notification.next(undefined);
            }, 3000);
        } else {
            clearInterval();
        }
    }
}
