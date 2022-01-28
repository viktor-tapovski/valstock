import { Component, OnInit } from '@angular/core';
import { ImageSize } from 'src/app/components/image-detail/image-detail.component';
import { ImageListService } from 'src/app/services/image-list.service';
import { ImageDetail, Image } from '../../shared/interfaces';

@Component({
    selector: 'val-image-detail-page',
    templateUrl: './image-detail-page.component.html',
    styleUrls: ['./image-detail-page.component.scss'],
})
export class ImageDetailPageComponent implements OnInit {
    imgDetail: ImageDetail;
    constructor(private imageListService: ImageListService) {}

    ngOnInit(): void {
        this.getImageDetail();
    }

    async getImageDetail(): Promise<ImageDetail> {
        const imageId = window.location.pathname.substring(14);
        return await this.imageListService.getImageDetail(imageId).then((image) => {
            this.imgDetail = image;
            return image;
        });
    }

    get sizes(): ImageSize[] {
        return [
            {
                title: 'Original',
                resolution: `(${this.imgDetail?.width} X ${this.imgDetail?.height})`,
                downloadUrl: `https://picsum.photos/id/${this.imgDetail?.id}/${this.imgDetail?.width}/${this.imgDetail?.height}`,
            },
            {
                title: 'Large',
                resolution: '(1920 X 2400)',
                downloadUrl: `https://picsum.photos/id/${this.imgDetail?.id}/1920/2400`,
            },
            {
                title: 'Medium',
                resolution: '(1280 X 1600)',
                downloadUrl: `https://picsum.photos/id/${this.imgDetail?.id}/1280/1600`,
            },
            {
                title: 'Small',
                resolution: '(640 X 800)',
                downloadUrl: `https://picsum.photos/id/${this.imgDetail?.id}/640/800`,
            },
        ];
    }

    get image(): Image {
        return {
            id: this.imgDetail?.id!,
            url: this.imgDetail?.url[0]!,
        };
    }
}
