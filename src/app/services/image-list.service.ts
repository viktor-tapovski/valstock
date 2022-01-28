import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay, map } from 'rxjs/operators';
import { ImageDetail, Image } from '../shared/interfaces';

@Injectable({
    providedIn: 'root',
})
export class ImageListService {
    private _imageDetail: ImageDetail;

    constructor(private http: HttpClient) {}

    getImageListUrls(page = 1, perPage = 20): Observable<Image[]> {
        const urlEndpoint = `https://picsum.photos/v2/list/?page=${page}&limit=${perPage}`;
        return this.http.get<ImageDetail[]>(urlEndpoint).pipe(
            shareReplay({ bufferSize: 1, refCount: true }),
            map((res) => {
                return res.map((image) => {
                    const randomHeight = Math.floor(Math.random() * (500 - 250 + 1) + 250).toString();
                    const imageUrl = image.download_url.replace(String(image.width), '416').replace(String(image.height), randomHeight);
                    return {
                        id: image.id,
                        url: [String(`${imageUrl}.jpg`), String(`${imageUrl}.webp`)],
                    } as Image;
                });
            })
        ) as Observable<Image[]>;
    }

    getImageDetail(id: string): Promise<ImageDetail> {
        const urlEndpoint = `https://picsum.photos/id/${id}/info`;
        return this.http
            .get<ImageDetail>(urlEndpoint)
            .toPromise()
            .then((res) => res)
            .catch((err) => err);
    }

    get imageDetail(): ImageDetail {
        return this._imageDetail;
    }
}
