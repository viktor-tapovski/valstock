import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Album } from 'src/app/shared/interfaces';
import { AlbumService } from 'src/app/services/album.service';
import { Router } from '@angular/router';

@Component({
  selector: 'val-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  dropdownVisible = false;

  @Input('isLoggedIn') isLoggedIn: boolean;

  @Output() onLogout = new EventEmitter();

  @ViewChild('dropdownList', { static: true }) dropdownList: ElementRef;

  constructor(private albumService: AlbumService, private router: Router) {}

  toggleDropdown(): void {
    this.dropdownVisible = !this.dropdownVisible;
  }

  trackByAlbum(index: number, album: Album): string {
    return album.id;
  }

  navigateToAlbum(albumId: string): void {
    this.dropdownVisible = false;
    this.router.navigateByUrl(`/album/${albumId}`);
  }

  logout(): void {
    this.onLogout.emit();
  }

  get albums(): Album[] {
    return this.albumService.getAllAlbums();
  }
}
