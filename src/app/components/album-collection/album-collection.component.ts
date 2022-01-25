import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { NavigationStart, Router, RouterEvent } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AlbumService } from 'src/app/services/album.service';
import { Album, Image } from 'src/app/shared/interfaces';

@Component({
    selector: 'val-album-collection',
    templateUrl: './album-collection.component.html',
    styleUrls: ['./album-collection.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlbumCollectionComponent implements OnInit {
    @Input() album: Album;

    constructor(private router: Router, private albumService: AlbumService, private changeDetectorRef: ChangeDetectorRef) {}

    get albumTitle(): string {
        return this.album?.name;
    }

    get albumDateCreation(): string {
        const date = new Date(this.album?.dateCreated);
        const options = { month: 'long', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-us', options as any);
    }

    get hasImagesInCollection(): boolean {
        return Boolean(this.album?.images.length);
    }

    get images(): Image[] {
        return this.album?.images;
    }

    ngOnInit(): void {
        this.router.events.pipe(filter((event) => event instanceof NavigationStart)).subscribe((event: RouterEvent) => {
            const albumId = event.url.slice(7);
            this.album = this.albumService.getExistingAlbum(albumId);
            this.changeDetectorRef.detectChanges();
        });
    }

    removeFromCollection(imageId: string): void {
        this.albumService.removeFromAlbum(this.album.id, imageId);
        window.location.reload();
    }

    back(): void {
        this.router.navigateByUrl('/');
    }

    save(): void {}

    trackByImageId(index: number, image: Image): string {
        return image.id;
    }
}
