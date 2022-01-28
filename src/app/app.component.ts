import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserAuthService } from './services/user-auth.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
})
export class AppComponent {
    constructor(private router: Router, private userAuthService: UserAuthService) {}

    logout(): void {
        this.userAuthService.logout();
    }

    get isHomePage(): boolean {
        return this.router.url === '/';
    }

    get isImageDetailPage(): boolean {
        return window.location.pathname.startsWith('/image-detail');
    }

    get isAlbumPage(): boolean {
        return window.location.pathname.startsWith('/album');
    }

    get isUserLoggedIn(): boolean {
        return this.userAuthService.isUserLoggedIn;
    }
}
