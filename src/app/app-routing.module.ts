import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { AlbumPageComponent } from './pages/album-page/album-page.component';
import { ImageDetailPageComponent } from './pages/image-detail-page/image-detail-page.component';
import { ImageListPageComponent } from './pages/image-list-page/image-list-page.component';

const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', component: ImageListPageComponent, canActivate: [AuthGuard] },
    {
        path: 'image-detail',
        component: ImageDetailPageComponent,
        children: [{ path: ':id', component: ImageDetailPageComponent }],
    },
    {
        path: 'album',
        component: AlbumPageComponent,
        children: [{ path: ':id', component: AlbumPageComponent }],
    },
];

@NgModule({
    imports: [
        RouterModule.forRoot(routes, {
            initialNavigation: 'disabled',
            relativeLinkResolution: 'legacy',
            onSameUrlNavigation: 'reload',
        }),
    ],
    exports: [RouterModule],
})
export class AppRoutingModule {}
