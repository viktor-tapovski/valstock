import { animate, state, style, transition, trigger } from '@angular/animations';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnDestroy, OnInit, Output, Renderer2 } from '@angular/core';
import { AlbumService } from 'src/app/services/album.service';
import { Album, Image } from '../../shared/interfaces';

@Component({
  selector: 'val-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  // animations: [
  //   trigger('sideMovement', [
  //     state('show', style({
  //       left: 50
  //     })),
  //     state('hide', style({
  //       left: 9999
  //     }))
  //   ]),
  //   transition('* => *', animate('300ms ease-in')),
  // ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalComponent implements OnInit, OnDestroy {
  opened = false;
  newAlbumTabActive = true;
  existingTabActive = false;
  albumName: string = '';
  selectedAlbums: string[] = [];

  @Input('image') image: Image;
  @Output() close: EventEmitter<void> = new EventEmitter<void>();

  constructor(private renderer: Renderer2, private albumService: AlbumService) { }

  ngOnInit(): void {
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
  }

  ngOnDestroy(): void {
    this.renderer.removeStyle(document.body, 'overflow');
  }

  selectToExisting(): void {
    this.existingTabActive = true;
    this.newAlbumTabActive = false;
  }

  selectNewAlbum(): void {
    this.newAlbumTabActive = true;
    this.existingTabActive = false;
  }

  selectExistingAlbum(event: any, albumId: string): void {
    const set = new Set(this.selectedAlbums);
    const hasDuplicates = set.has(albumId);
    if (event.target.checked && !hasDuplicates) {
      this.selectedAlbums.push(event.target.value);
    } else {
      this.selectedAlbums.splice(this.selectedAlbums.indexOf(event.target.value), 1);
    }
  }

  addToExisting(albumId: string): void {
    this.albumService.addToExisting(albumId, this.image);
  }

  cancel(): void {
    this.opened = false;
    this.renderer.removeStyle(document.body, 'overflow');
    this.close.emit();
  }

  save(): void {
    if (this.existingTabActive) {
      this.selectedAlbums.forEach(selectedAlbumId => {
        this.addToExisting(selectedAlbumId);
      });
    }
    if (this.newAlbumTabActive) {
      this.albumService.createNewAlbum(this.albumName);
    }
    setTimeout(() => this.cancel(), 300);
  }

  open(): void {
    this.opened = true;
  }

  trackByAlbum(index: number, album: Album): string {
    return album.id;
  }

  selectedAlbum(albumId: string): string {
    return this.selectedAlbums.find(selectedAlbumId => selectedAlbumId === albumId)!;
  }

  get albums(): Album[] {
    return this.albumService.getAllAlbums();
  }

  get isTabDisabled(): boolean {
    return this.albums.length === 0;
  }

  get isDisabled(): boolean {
    return this.newAlbumTabActive ? this.albumName.length === 0 : this.existingTabActive ? this.selectedAlbums.length === 0 : true;
  }
}
