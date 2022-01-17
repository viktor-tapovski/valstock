import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AlbumService } from 'src/app/services/album.service';
import { Album } from 'src/app/shared/interfaces';

@Component({
  selector: 'val-album-collection',
  templateUrl: './album-collection.component.html',
  styleUrls: ['./album-collection.component.scss']
})
export class AlbumCollectionComponent {
  @Input() album: Album;

  constructor(private router: Router, private albumService: AlbumService) { }

  get albumTitle(): string {
    return this.album?.name;
  }

  get albumDateCreation(): string {
    const date = new Date(this.album?.dateCreated);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-us', options as any);
  }

  removeFromCollection(imageId: string): void {
    // this.albumService.removeFromAlbum(this.album.id, imageId);
  }

  back(): void {
    this.router.navigateByUrl('/');
  }

  save(): void {}

}
