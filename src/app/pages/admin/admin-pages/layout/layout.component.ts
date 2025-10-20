import { Component, OnInit } from '@angular/core';
import { FormControlStyleComponent } from './form-control-style/form-control-style.component';
import { HeaderComponent } from './component/header/header.component';
import { BannerComponent } from './component/banner/banner.component';
import { MenuComponent } from './component/menu/menu.component';
import { LayoutService } from '../../../../../shared/services/layout/layout.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    FormControlStyleComponent,
    HeaderComponent,
    BannerComponent,
    MenuComponent
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  constructor(
    private layoutService: LayoutService
  ) { }
  //layout
  backgroundColor = '#132052';
  textColor = '#ffffff';
  bannerUrl = '/MenuSafeHouse/MenuSafeHouse-0001.jpg'
  backgroundUrl = '';

  //item
  border = false;
  borderColorItem = '';
  borderBackgroundColor = '';

  //logo
  logo = '';
  title = '';


  ngOnInit(): void {
    this.layoutService.getLayout().subscribe(
      res => {
        //layout
        this.backgroundColor = res.data.background_color;
        this.textColor = res.data.text_color;
        this.bannerUrl ='/public/view/image/'+ res.data.banner_url;
        this.backgroundUrl = `url('/public/view/image/${res.data.background_url}')`;

        //item
        this.border = res.data.border_item;
        this.borderColorItem = res.data.border_item_color;
        this.borderBackgroundColor = res.data.background_item_color;

        //logo & title
        this.logo ='/public/view/image/'+ res.data.logo_url;
        this.title = res.data.title;
      },
      err => {
        console.log(err);
        
      }
    )
  }
  changeStyle(change: any) {
    if (change.key === 'backgroundColor') {
      this.backgroundColor = change.change;
    }
    if (change.key === 'textColor') {
      this.textColor = change.change;
    }
    if (change.key === 'bannerImage') {
      this.bannerUrl = change.change;
    }
    if (change.key === 'backgroundImage') {
      this.backgroundUrl = `url(${change.change})`;
    }
    if (change.key === 'borderItem') {
      this.border = change.change;
    }
    if (change.key === 'borderColorItem') {
      this.borderColorItem = change.change;
    }
    if (change.key === 'backgroundColorItem') {
      this.borderBackgroundColor = change.change;
    }


  }

}
