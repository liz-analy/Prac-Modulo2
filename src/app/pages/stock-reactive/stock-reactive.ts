import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../interfaces/stock.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-reactive',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './stock-reactive.html',
  styleUrl: './stock-reactive.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StockReactive { 
  stockTitle = signal<string>("Stock Reactivo");

  private fb = inject(FormBuilder);
   public myForm = this.fb.group({
    product: ['', [Validators.required, Validators.minLength(3)]],
    cuantity: [0, [Validators.required, Validators.min(1)]],
    existance: [0, [Validators.required, Validators.min(0)]]
   });

   public reactiveStockList = signal<Stock[]>([]);

   public onSubmit() {
    if (this.myForm.invalid)
      return;

    const newStock: Stock = {
      id: Math.floor(Math.random() * 10000),
      name: this.myForm.value.product!,
      cuantity: this.myForm.value.cuantity!,
      existance: this.myForm.value.existance!
    };

    this.reactiveStockList.update(list => [...list, newStock]);

    this.myForm.reset({
      product: '',
      cuantity: 0,
      existance: 0
    });
   }

}
