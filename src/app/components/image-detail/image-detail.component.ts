import { Component, ComponentFactoryResolver, ComponentRef, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ImageDetail, Image } from '../../shared/interfaces';
import { ModalComponent } from '../modal/modal.component';

export interface ImageSize {
    title: string;
    resolution: string;
    downloadUrl: string;
}

@Component({
    selector: 'val-image-detail',
    templateUrl: './image-detail.component.html',
    styleUrls: ['./image-detail.component.scss'],
})
export class ImageDetailComponent {
    private modalRef: ComponentRef<ModalComponent>;
    private subscription: Subscription = new Subscription();
    dropdownVisible = false;

    @Input() image: Image;
    @Input() imageDetail: ImageDetail;
    @Input() sizes: ImageSize[];

    @ViewChild('modal', { read: ViewContainerRef }) modal!: ViewContainerRef;

    constructor(private componentFactoryResolver: ComponentFactoryResolver) {}

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }

    addToAlbum(): void {
        const dynamicComponentFactory = this.componentFactoryResolver.resolveComponentFactory(ModalComponent);
        this.modalRef = this.modal.createComponent(dynamicComponentFactory);
        this.modalRef.instance.image = this.image;
        const modalSubscription = this.modalRef.instance.close.pipe(tap(() => this.modalRef.destroy())).subscribe();

        this.subscription.add(modalSubscription);
    }

    downloadImage(size: ImageSize): void {
        this.toggleDropdown();
    }

    toggleDropdown(): void {
        this.dropdownVisible = !this.dropdownVisible;
    }

    trackBySize(index: number, size: ImageSize): string {
        return size.title;
    }

    goBack(): void {
        console.log('goBack clicked');
    }
}
