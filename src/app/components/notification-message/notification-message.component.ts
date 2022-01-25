import { Component, OnDestroy, OnInit } from '@angular/core';
import { NotificationService, Notification, NotificationType } from 'src/app/services/notification.service';

@Component({
    selector: 'val-notification-message',
    templateUrl: './notification-message.component.html',
    styleUrls: ['./notification-message.component.scss'],
})
export class NotificationMessageComponent implements OnInit, OnDestroy {
    private notification: Notification;
    constructor(private notificationService: NotificationService) {}

    ngOnInit(): void {
        this.notificationService.notification.subscribe((notification: Notification) => {
            this.notification = notification;
        });
    }

    ngOnDestroy(): void {
        if (this.notificationService.notification) {
            this.notificationService.notification.unsubscribe();
        }
    }

    get notificationText(): string {
        return this.notification?.message;
    }

    get notificationType(): NotificationType {
        return this.notification?.type;
    }

    get showMessageText(): boolean {
        return !!this.notification?.message.length;
    }
}
