import { Component, AfterViewInit, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { AlbumService } from 'src/app/services/album.service';
import { Album } from 'src/app/shared/interfaces';

@Component({
  selector: 'val-album-page',
  templateUrl: './album-page.component.html',
  styleUrls: ['./album-page.component.scss']
})
export class AlbumPageComponent implements OnInit {
  album: Album;

  constructor(private albumService: AlbumService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    const albumId = window.location.pathname.substring(7);
    this.album = this.albumService.getExistingAlbum(albumId);
    this.route.params.subscribe(
      (params: Params) => {
        console.log(albumId);
      }
    );
  }

}
