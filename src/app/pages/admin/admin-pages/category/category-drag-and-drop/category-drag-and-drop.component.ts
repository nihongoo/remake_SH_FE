import { Component, Inject } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { Category } from '../../../../../../shared/interfaces/category.interface';
import { CategoryService } from '../../../../../../shared/services/category/category.service';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';

@Component({
  selector: 'app-category-drag-and-drop',
  standalone: true,
  imports: [
    CdkDrag,
    CdkDropList,
    NzModalModule,
    NzButtonModule,
    NzToolTipModule
  ],
  templateUrl: './category-drag-and-drop.component.html',
  styleUrl: './category-drag-and-drop.component.scss'
})
export class CategoryDragAndDropComponent {


  constructor(
    @Inject(NZ_MODAL_DATA) public data: Category[],
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private modalRef: NzModalRef
  ) { }


  drop(event: CdkDragDrop<Category[]>) {
    moveItemInArray<Category>(this.data, event.previousIndex, event.currentIndex);
  }

  handleUpdate() {
    const body = this.data.map((cate, index) => {
      return {
        id: cate.id,
        index: index + 1
      }
    })
    this.categoryService.updateIndex(body).subscribe(
      res => {
        this.toastrService.success(report.type.success, report.message.success)
        this.modalRef.close();
      }
    )

  }
  close() {
    this.modalRef.close();
  }

}
