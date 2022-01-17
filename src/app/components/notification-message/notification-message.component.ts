import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'val-notification-message',
  templateUrl: './notification-message.component.html',
  styleUrls: ['./notification-message.component.scss']
})
export class NotificationMessageComponent implements OnChanges {

  @Input() messageText: string;

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
  }

}
