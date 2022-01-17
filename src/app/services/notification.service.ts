import { Injectable } from '@angular/core';

export enum NotificationType {
  Error,
  Warning,
  Success
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() {}

  showNotificationMessage(message: string, type: NotificationType): void {
    console.log(message, type);
  }
}
