import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true  //  standalone pipe
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercent: number = 10): number {
    if (!price) return 0;
    const discount = price * (discountPercent / 100);
    return price - discount;
  }
}