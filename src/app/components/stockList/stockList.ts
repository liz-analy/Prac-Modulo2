import { ChangeDetectionStrategy, Component, signal, input } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';
import { StockService } from '../../services/stockService';

@Component({
  selector: 'stock-list',
  imports: [],
  templateUrl: './stockList.html',
  styleUrl: './stockList.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {
  stockTitle = signal<string>('Listado del stock');
  stockList = input.required<Stock[]>();
 }
