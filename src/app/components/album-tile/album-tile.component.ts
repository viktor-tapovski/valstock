import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Image } from 'src/app/shared/interfaces';

@Component({
    selector: 'val-album-tile',
    templateUrl: './album-tile.component.html',
    styleUrls: ['./album-tile.component.scss'],
})
export class AlbumTileComponent {
    @Input() image: Image;
    @Output() onRemoveImage = new EventEmitter();
}
