import { Component, OnInit } from '@angular/core';
import { MenuComponent } from '../../components/menu/menu.component';
import { MenuService } from '../../../shared/services/menu.service';
import { MenuData, Background } from '../../../shared/interface';
import { ModalComponent } from '../../components/modal/modal.component';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Product } from '../../../shared/interfaces/product.interface';
import {
  Category,
  GroupCategory,
} from '../../../shared/interfaces/category.interface';
import { ActivatedRoute } from '@angular/router';
import { TableService } from '../../../shared/services/table/table.service';
import { ToasterService } from '../../toastr/toaster.service';
import { TableBodyData } from '../../../shared/interfaces/table.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import { OrderBodyData } from '../../../shared/interfaces/order.interface';
import { LanguageService } from '../../../shared/services/language/language.service';
import { report } from '../../../shared/message/report';
import { LayoutService } from '../../../shared/services/layout/layout.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MenuComponent, MatButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  constructor(
    private readonly menuService: MenuService,
    private readonly bottomSheet: MatBottomSheet,
    private route: ActivatedRoute,
    private tableService: TableService,
    private languageService: LanguageService,
    private orderService: OrderService,
    private toastr: ToasterService,
    private layoutService: LayoutService,
  ) {}

  data: MenuData = {
    background: [],
  };

  tableId: string = '';

  categories: Category[] = [];

  parentCategories: Category[] = [];

  childCategories: Category[] = [];

  groupCategories: GroupCategory[] = [];

  category: Category = {
    id: '',
    name_en: '',
    name_vn: '',
    destination: undefined,
    index: 0,
  };

  backgrounds: Background[] = [];

  products: Product[] = [];

  product: Product = {
    category: {
      id: '',
      name_en: '',
      name_vn: '',
      destination: undefined,
      index: 0,
    },
    id: '',
    name_en: '',
    name_vn: '',
    price: 0,
    status: false,
    image: '',
  };

  language = 'VN';

  //Menu style
  backGroundImageUrl = '';
  backgroundColor = '#132052';
  //Item style
  backgroundItem = '#6680e921';
  borderColor = '#6680e921';
  border = false;
  //Banner style
  bannerUrl = '/MenuSafeHouse/MenuSafeHouse-0001.jpg';

  ngOnInit(): void {
    this.language = this.languageService.language();
    const tableId = this.route.snapshot.paramMap.get('tableId');
    this.getLayout();

    if (tableId) {
      this.getTableUnset(tableId);
    }
    this.menuService.getAllCategories().subscribe((res) => {
      this.categories = res.data;
      let childCategories = [];
      for (const category of this.categories) {
        if (!category.category) {
          this.parentCategories.push(category);
          this.category = category;
        } else if (category.category) {
          this.category = category;
          childCategories.push(category);
        }
      }
      this.childCategories = childCategories.sort((a, b) => a.index - b.index);
      this.handleGroupCategories();
    });

    this.menuService.getAllProducts().subscribe((res) => {
      this.products = res.data.filter((f) => f.status !== false);
    });
  }

  selectProductEvent(product: Product) {
    this.product = product;
    this.bottomSheet.open(ModalComponent, {
      data: this.product,
    });
  }

  getTableUnset(tableId: string) {
    this.tableService.getTableById(tableId).subscribe((res) => {
      if (res.errors) {
        this.toastr.info(report.type.info, report.message.qrScan);
        return;
      }
      const tableIdLocal = localStorage.getItem('tableId');
      if (tableIdLocal === tableId) {
        return;
      }
      localStorage.setItem('tableId', tableId);
      const updateTable: TableBodyData = {
        ...res.data,
        status: 'SET',
      };
      this.tableService.updateTable(tableId, updateTable).subscribe(
        (res) => {
          if (res.errors) {
            console.log(res.errors);
            return;
          }
          this.getOneOrderByTableId(tableId);
        },
        (err) => {
          console.log(err);
        },
      );
    });
  }

  getOneOrderByTableId(tableId: string) {
    this.orderService.getOneOrderByTableId(tableId).subscribe(
      (res) => {
        if (res.errors) {
          this.orderService
            .createOrder({
              tableId: tableId,
              userId: '67ef64b4cb41160882da5002',
              totalPrice: 0,
              finalPrice: 0,
              discountPrice: 0,
              coupon: 0,
              status: 'UNCHECKED',
            } as OrderBodyData)
            .subscribe((res) => {
              localStorage.setItem('orderId', res.data.id);
            });
        } else {
          localStorage.setItem('orderId', res.data.id);
        }
      },
      (err) => {
        console.log(err);
      },
    );
  }

  handleGroupCategories() {
    this.groupCategories = this.parentCategories
      .map((parent) => {
        return {
          ...parent,
          children: this.childCategories.filter(
            (child) => child.category && child.category.id === parent.id,
          ),
        };
      })
      .sort((a, b) => a.index - b.index);
  }

  getLayout() {
    this.layoutService.getLayout().subscribe((res) => {
      this.backGroundImageUrl = `url('/public/view/image/${res.data.background_url}')`;
      this.backgroundColor = res.data.background_color;
      this.bannerUrl = '/public/view/image/' + res.data.banner_url;
      this.backgroundItem = res.data.background_item_color;
      this.border = res.data.border_item;
      this.borderColor = res.data.border_item_color;
      console.log(this.bannerUrl, this.backGroundImageUrl);
    });
  }
}
