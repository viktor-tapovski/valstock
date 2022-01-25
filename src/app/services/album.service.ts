import { Injectable } from '@angular/core';
import { Album, Image } from '../shared/interfaces';
import { NotificationService, NotificationType } from './notification.service';

@Injectable({
    providedIn: 'root',
})
export class AlbumService {
    constructor(private notificationService: NotificationService) {}

    createNewAlbum(name: string, image: Image): void {
        const album = {
            id: Math.floor((1 + Math.random()) * 0x10000)
                .toString(16)
                .substring(1),
            name: name,
            dateCreated: new Date(),
            images: [image],
        } as Album;
        localStorage.setItem(album.id, JSON.stringify(album));
        this.notificationService.showNotificationMessage(`Album ${name} created!`, NotificationType.Success);
    }

    addToExisting(albumId: string, image: Image): void {
        const album = JSON.parse(localStorage.getItem(albumId)!) as Album;
        const ids = album.images.map((image) => image.id);
        const set = new Set(ids);
        const hasDuplicates = set.has(image.id);
        if (!hasDuplicates) {
            album.images.push(image);
            localStorage.setItem(albumId, JSON.stringify(album));
            this.notificationService.showNotificationMessage(`Image added to your album: ${album.name}`, NotificationType.Success);
        } else {
            this.notificationService.showNotificationMessage('Image already in album!', NotificationType.Warning);
        }
    }

    removeFromAlbum(albumId: string, imageId: string): void {
        const album = JSON.parse(localStorage.getItem(albumId)!) as Album;
        const images = album.images.filter((image) => image.id !== imageId);
        const updated = {
            id: album.id,
            name: album.name,
            dateCreated: album.dateCreated,
            images: images,
        } as Album;
        album.images = images;
        localStorage.setItem(albumId, JSON.stringify(updated));
        this.notificationService.showNotificationMessage(`Image removed from ${album.name}`, NotificationType.Warning);
    }

    getExistingAlbum(albumId: string): Album {
        return JSON.parse(localStorage.getItem(albumId)!) as Album;
    }

    getAllAlbums(): Album[] {
        const data = JSON.parse(JSON.stringify(localStorage));
        const albums: Album[] = Object.keys(data).map((i) => {
            return JSON.parse(data[i]) as Album;
        });
        return albums;
    }
}
