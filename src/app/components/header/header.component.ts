import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Album } from 'src/app/shared/interfaces';
import { AlbumService } from 'src/app/services/album.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'val-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
    dropdownVisible = false;

    @Input('isLoggedIn') isLoggedIn: boolean;

    @Output() onLogout = new EventEmitter();

    @ViewChild('dropdownList', { static: true }) dropdownList: ElementRef;

    constructor(private albumService: AlbumService, private router: Router, private activatedRoute: ActivatedRoute) {}

    get albums(): Album[] {
        return this.albumService.getAllAlbums();
    }

    isRouteActive(albumId: string): boolean {
        return this.router.url.includes(albumId);
    }

    toggleDropdown(): void {
        this.dropdownVisible = !this.dropdownVisible;
    }

    trackByAlbum(index: number, album: Album): string {
        return album.id;
    }

    navigateToAlbum(albumId: string): void {
        this.dropdownVisible = false;
        this.router.navigateByUrl(`/album/${albumId}`).then(() => window.location.reload());
    }

    logout(): void {
        this.onLogout.emit();
    }
}
