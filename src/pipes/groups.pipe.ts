import { Pipe, PipeTransform } from '@angular/core';
import { Group } from '../entities/group';

@Pipe({
  name: 'groups'
})
export class GroupsPipe implements PipeTransform {

  transform(value: Group[], arg?: string): string {
    if (arg == 'perms') {
      return value.map(group => group.permissions)
                  .flat()
                  .reduce((unique: string[], perm) => unique.includes(perm) ? unique : [...unique, perm], [])
                  .join(', ');
    }
    return value.map(group => group.name).join(', ');
  }

}
