import { Component, ComponentFactoryResolver, ComponentRef, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ImageDetail, Image } from '../../shared/interfaces';
import { ModalComponent } from '../modal/modal.component';

export interface ImageSize {
  title: string,
  resolution: string;
  downloadUrl: string;
}

@Component({
  selector: 'val-image-detail',
  templateUrl: './image-detail.component.html',
  styleUrls: ['./image-detail.component.scss']
})
export class ImageDetailComponent {
  private modalRef: ComponentRef<ModalComponent>;
  private subscription: Subscription = new Subscription;
  dropdownVisible = false;

  @Input() imageDetail: ImageDetail;

  @ViewChild('modal', { read: ViewContainerRef }) modal!: ViewContainerRef;

  constructor(private componentFactoryResolver: ComponentFactoryResolver) { }

  ngOnDestroy(): void {
      this.subscription.unsubscribe();
  }

  addToAlbum(): void {
    const dynamicComponentFactory = this.componentFactoryResolver.resolveComponentFactory(ModalComponent);
    this.modalRef = this.modal.createComponent(dynamicComponentFactory);
    this.modalRef.instance.image = this.image;
    const modalSubscription = this.modalRef.instance.close
      .pipe(tap(() => this.modalRef.destroy()))
      .subscribe();

    this.subscription.add(modalSubscription);
  }

  downloadImage(size: ImageSize): void {
    console.log('downloadImage clicked', size);
  }

  toggleDropdown(): void {
    this.dropdownVisible = !this.dropdownVisible;
  }

  trackBySize(index: number, size: ImageSize): string {
    return size.title
  }

  goBack(): void {
    console.log('goBack clicked');
  }

  get sizes(): ImageSize[] {
    return [
      {
        title: 'Original',
        resolution: `(${this.imageDetail?.width} X ${this.imageDetail?.height})`,
        downloadUrl: `https://picsum.photos/id/${this.imageDetail?.id}/${this.imageDetail?.width}/${this.imageDetail?.height}`
      },
      {
        title: 'Large',
        resolution: '(1920 X 2400)',
        downloadUrl: `https://picsum.photos/id/${this.imageDetail?.id}/1920/2400`
      },
      {
        title: 'Medium',
        resolution: '(1280 X 1600)',
        downloadUrl: `https://picsum.photos/id/${this.imageDetail?.id}/1280/1600`
      },
      {
        title: 'Small',
        resolution: '(640 X 800)',
        downloadUrl: `https://picsum.photos/id/${this.imageDetail?.id}/640/800`
      },
    ]
  }

  get image(): Image {
    return {
      id: this.imageDetail?.id,
      url: this.imageDetail?.url[0]
    }
  }
}
