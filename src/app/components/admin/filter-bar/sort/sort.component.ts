import { Component, EventEmitter, Output } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-sort',
  standalone: true,
  imports: [
    NzIconModule,
    NzButtonModule
  ],
  templateUrl: './sort.component.html',
  styleUrl: './sort.component.scss'
})
export class SortComponent {
  sort: string | null = null;
  @Output() sortChange = new EventEmitter();
  changeSort() {
    if (this.sort === null) {
      this.sort = 'up';
    }else if (this.sort === 'up') {
      this.sort = 'down';
    }else if (this.sort === 'down') {
      this.sort = null;
    }
    this.sortChange.emit(this.sort);
  }

}
