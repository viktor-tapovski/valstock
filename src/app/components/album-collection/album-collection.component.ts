import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Album } from 'src/app/shared/interfaces';

@Component({
  selector: 'val-album-collection',
  templateUrl: './album-collection.component.html',
  styleUrls: ['./album-collection.component.scss']
})
export class AlbumCollectionComponent {
  @Input() album: Album;

  constructor(private router: Router) { }

  get albumTitle(): string {
    return this.album?.name;
  }

  get albumDateCreation(): string {
    const date = new Date(this.album.dateCreated);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-us', options as any);
  }

  removeFromCollection(imageId: string): void {}

  back(): void {
    this.router.navigateByUrl('/');
  }

  save(): void {}

}
