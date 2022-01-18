import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AuthGuard } from './guards/auth.guard';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AlbumService } from './services/album.service';
import { HeaderComponent } from './components/header/header.component';
import { ImageTileComponent } from './components/image-tile/image-tile.component';
import { ModalComponent } from './components/modal/modal.component';
import { ImageDetailComponent } from './components/image-detail/image-detail.component';
import { AlbumPageComponent } from './pages/album-page/album-page.component';
import { ImageDetailPageComponent } from './pages/image-detail-page/image-detail-page.component';
import { ImageListPageComponent } from './pages/image-list-page/image-list-page.component';
import { LoginComponent } from './components/login/login.component';
import { UserAuthService } from './services/user-auth.service';
import { NotificationMessageComponent } from './components/notification-message/notification-message.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { FilterPipe } from './shared/filter.pipe';
import { NotificationService } from './services/notification.service';
import { AlbumCollectionComponent } from './components/album-collection/album-collection.component';
import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { AlbumTileComponent } from './components/album-tile/album-tile.component';

@NgModule({
    declarations: [
        AppComponent,
        HeaderComponent,
        ImageTileComponent,
        ModalComponent,
        ImageDetailComponent,
        AlbumPageComponent,
        ImageDetailPageComponent,
        ImageListPageComponent,
        LoginComponent,
        NotificationMessageComponent,
        FooterComponent,
        LoginPageComponent,
        FilterPipe,
        AlbumCollectionComponent,
        AlbumTileComponent,
    ],
    imports: [BrowserModule, AppRoutingModule, HttpClientModule, BrowserAnimationsModule, FormsModule, ReactiveFormsModule],
    providers: [
        AlbumService,
        AuthGuard,
        UserAuthService,
        NotificationService,
        { provide: LocationStrategy, useClass: PathLocationStrategy },
    ],
    bootstrap: [AppComponent],
})
export class AppModule {}
