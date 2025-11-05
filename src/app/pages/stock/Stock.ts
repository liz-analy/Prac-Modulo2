import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StockList } from '../../components/stockList/stockList';
import { StockAdd } from '../../components/stockAdd/stockAdd';
import { StockService } from '../../services/stockService';
@Component({
  selector: 'app-stock',
  imports: [StockAdd, StockList],
  templateUrl: './Stock.html',
  styleUrl: './Stock.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stock { 
  public stockService = inject(StockService);
}
