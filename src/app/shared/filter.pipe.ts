import { Pipe, PipeTransform } from '@angular/core';
import { Album } from './interfaces';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(albums: Album[]): any {
    albums.sort((a: Album, b: Album) => <any>new Date(a.dateCreated) - <any>new Date(b.dateCreated));
    return albums.map(o => o);
  }
}
