import { AfterViewInit, Component, ComponentFactoryResolver, ComponentRef, OnDestroy, ViewChild, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ModalComponent } from 'src/app/components/modal/modal.component';
import { ImageListService } from 'src/app/services/image-list.service';
import { Image } from '../../shared/interfaces';

@Component({
    selector: 'val-image-list-page',
    templateUrl: './image-list-page.component.html',
    styleUrls: ['./image-list-page.component.scss'],
})
export class ImageListPageComponent implements AfterViewInit, OnDestroy {
    images: Image[];
    private modalRef: ComponentRef<ModalComponent>;
    private subscription: Subscription = new Subscription();

    @ViewChild('modal', { read: ViewContainerRef }) modal!: ViewContainerRef;

    constructor(private imageListService: ImageListService, private componentFactoryResolver: ComponentFactoryResolver) {}

    async ngAfterViewInit(): Promise<void> {
        await this.imageListService
            .getImageListUrls(1, 30)
            .toPromise()
            .then((data) => (this.images = data));
    }

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }

    addToAlbum(image: Image): void {
        const dynamicComponentFactory = this.componentFactoryResolver.resolveComponentFactory(ModalComponent);
        this.modalRef = this.modal.createComponent(dynamicComponentFactory);
        this.modalRef.instance.image = image;
        const modalSubscription = this.modalRef.instance.close.pipe(tap(() => this.modalRef.destroy())).subscribe();

        this.subscription.add(modalSubscription);
    }

    async loadMore(): Promise<void> {
        let pageNumber = 1;
        const imagesPerPage = 30;
        await this.imageListService
            .getImageListUrls(pageNumber++, imagesPerPage * pageNumber)
            .toPromise()
            .then((data) => (this.images = [...this.images, ...data]));
    }

    trackByImage(index: number, image: Image): string {
        return image.id;
    }
}
