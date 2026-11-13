import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, EMPTY, catchError, concatMap, finalize, scan, shareReplay, takeWhile, tap } from 'rxjs';
import { Product } from './dto/product.dto';
import { ProductService } from './services/product.service';
import { Settings } from './dto/product-settings.dto';

interface ProductState { products: Product[]; total: number; nextSkip: number; }

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe],
})
export class ProductsComponent {
  private readonly service = inject(ProductService);
  private readonly requests = new BehaviorSubject<Settings>({ limit: 12, skip: 0 });
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly total = signal<number | null>(null);
  private nextSkip = 0;

  // concatMap traite les pages dans l'ordre; scan accumule les pages déjà affichées.
  // takeWhile inclut la dernière page puis ferme le flux dès que total est atteint.
  readonly products$ = this.requests.pipe(
    concatMap((settings) => this.service.getProducts(settings).pipe(
      tap(() => this.error.set(false)),
      catchError(() => { this.error.set(true); return EMPTY; }),
      finalize(() => this.loading.set(false)),
    )),
    scan((state: ProductState, page) => {
      const seen = new Set(state.products.map((product) => product.id));
      const products = [...state.products, ...page.products.filter((product) => !seen.has(product.id))];
      this.nextSkip = page.skip + page.products.length;
      this.total.set(page.total);
      return { products, total: page.total, nextSkip: this.nextSkip };
    }, { products: [], total: Infinity, nextSkip: 0 }),
    takeWhile((state) => state.nextSkip < state.total, true),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  more(): void {
    if (this.loading() || (this.total() !== null && this.nextSkip >= this.total()!)) return;
    this.loading.set(true);
    this.requests.next({ limit: 12, skip: this.nextSkip });
  }
}
