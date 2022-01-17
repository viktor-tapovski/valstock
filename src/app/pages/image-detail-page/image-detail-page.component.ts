import { Component } from '@angular/core';
import { ImageListService } from 'src/app/services/image-list.service';
import { ImageDetail } from '../../shared/interfaces';

@Component({
  selector: 'val-image-detail-page',
  templateUrl: './image-detail-page.component.html',
  styleUrls: ['./image-detail-page.component.scss']
})
export class ImageDetailPageComponent {

  constructor(private imageListService: ImageListService) { }

  get imageDetail(): ImageDetail {
    return this.imageListService.imageDetail;
  }

}
