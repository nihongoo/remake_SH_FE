export interface MenuData {
  group: Group[]
  background: any[]
}

export interface MenuItem {
  name_en: string;
  name_vi: string;
}

export interface Group extends MenuItem {
  subgroup: Group[];
  items: Item[];
}

export interface Background {
  name: string
}

export interface Item extends MenuItem {
  description_en: string;
  description_vi: string;
  price: number;
  unit: string;
  quantity: any;
  weight: string;
}
