import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NzColor, NzColorPickerModule } from 'ng-zorro-antd/color-picker';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { LayoutService } from '../../../../../../shared/services/layout/layout.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';

@Component({
  selector: 'app-form-control-style',
  standalone: true,
  imports: [
    NzColorPickerModule,
    NzButtonModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzIconModule,
    NzCheckboxModule
  ],
  templateUrl: './form-control-style.component.html',
  styleUrl: './form-control-style.component.scss'
})
export class FormControlStyleComponent implements OnInit{
  
  @Output() change = new EventEmitter();
  bannerFile: File | null = null;
  previewBannerUrl: string | ArrayBuffer | null = null;
  backgroundFile: File | null = null;
  previewBackgroundUrl: string | ArrayBuffer | null = null;
  logoFile: File | null = null;
  previewLogoUrl: string | ArrayBuffer | null = null;

  form = new FormGroup({
    title: new FormControl(''),
    backgroundColor: new FormControl('#132052'),
    textColor: new FormControl('#ffffff'),
    borderItem: new FormControl(false),
    backgroundColorItem: new FormControl('#13205204'),
    borderColorItem: new FormControl('#000000')
  });
  constructor(
    private layoutService: LayoutService,
    private toastrService: ToasterService
  ) { }
  
  ngOnInit(): void {
    this.getLayout();
  }

  getLayout() {
    this.layoutService.getLayout().subscribe(
      res => {
        this.form.patchValue({
          title: res.data.title,
          backgroundColor: res.data.background_color,
          textColor: res.data.text_color,
          borderItem: res.data.border_item,
          backgroundColorItem: res.data.background_item_color,
          borderColorItem: res.data.border_item_color
        });
        this.previewBackgroundUrl = '/public/view/image/'+res.data.background_url;
        this.previewBannerUrl ='/public/view/image/'+ res.data.banner_url;
        this.previewLogoUrl ='/public/view/image/'+ res.data.logo_url;
      }
    )
  }
  changeColor(color: { color: NzColor; format: string; }, key: string) {
    this.change.emit({
      key: key,
      change: color.color.originalInput
    })
  }

  onFileChange(type: string, event: any) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (type === 'banner') {
      this.bannerFile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewBannerUrl = reader.result;
        this.change.emit({
          key: 'bannerImage',
          change: this.previewBannerUrl
        })
      };
      reader.readAsDataURL(file);
    }
    if (type === 'background') {
      this.backgroundFile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewBackgroundUrl = reader.result;
        this.change.emit({
          key: 'backgroundImage',
          change: this.previewBackgroundUrl
        })
      };
      reader.readAsDataURL(file);
    }
    if (type === 'logo') {
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewLogoUrl = reader.result;
        this.change.emit({
          key: 'logoImage',
          change: this.previewLogoUrl
        })
      };
      reader.readAsDataURL(file);
    }
  }
  onSubmit(): void {
    const formData = new FormData();
    if (this.bannerFile) {
      formData.append('banner', this.bannerFile);
    }
    if (this.backgroundFile) {
      formData.append('background', this.backgroundFile);
    }
    if (this.logoFile) {
      formData.append('logo',this.logoFile)
    }

    const body = {
      title: this.form.value.title,
      background_color: this.form.value.backgroundColor,
      text_color: this.form.value.textColor,
      border_item: this.form.value.borderItem,
      background_item_color: this.form.value.backgroundColorItem,
      border_item_color: this.form.value.borderColorItem
    }
    formData.append('layoutData', JSON.stringify(body));
    this.layoutService.createLayout(formData).subscribe(
      res => {
        this.toastrService.success(report.type.success, report.message.blank,'Thay đổi giao diện thành công!');
      },
      err => {
        this.toastrService.error(report.type.error, report.message.blank, 'Thay đổi giao diện thất bại!');
        console.log('err',err);
      }
    )
  }

  clearImage(id: string, type: string) {
    if (type === 'banner') {
      this.bannerFile = null;
      this.previewBannerUrl = null;
      this.change.emit({
        key: 'bannerImage',
        change: null
      })
    }
    if (type === 'background') {
      this.backgroundFile = null;
      this.previewBackgroundUrl = null;
      this.change.emit({
        key: 'backgroundImage',
        change: null
      })
    }
    if (type === 'logo') {
      this.logoFile = null;
      this.previewLogoUrl = null;
      this.change.emit({
        key: 'logoImage',
        change: null
      })
    }
    const fileInput = document.getElementById(id) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }
  onCheckedChange() {
    this.change.emit({
      key: 'borderItem',
      change: this.form.value.borderItem
    })
    
  }
}

