import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ImageListService } from 'src/app/services/image-list.service';
import { Image } from '../../shared/interfaces';

@Component({
    selector: 'val-image-tile',
    templateUrl: './image-tile.component.html',
    styleUrls: ['./image-tile.component.scss'],
})
export class ImageTileComponent {
    @Input() image: Image;

    @Output() onAddToAlbum: EventEmitter<Image> = new EventEmitter();

    constructor(private router: Router, private imageListService: ImageListService) {}

    async navigateToDetail(): Promise<void> {
        await this.imageListService.getImageDetail(this.image.id).then((image) => (this.image = image));
        this.router.navigate([`/image-detail/${this.image.id}`]);
    }

    addToAlbum(): void {
        this.onAddToAlbum.emit(this.image);
    }
}
