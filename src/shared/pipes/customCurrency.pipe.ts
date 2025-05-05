import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customCurrency',
  standalone: true
})
export class CustomCurrencyPipe implements PipeTransform {

  transform(value: number): string {
    ;
    const res = new Intl.NumberFormat('VND', { style: 'currency', currency: 'VND' }).format(value);

    return res;
  }

}
