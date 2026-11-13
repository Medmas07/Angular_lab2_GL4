import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PRODUCTS } from './product.data';

@Component({
  selector: 'app-products-filter',
  imports: [],
  templateUrl: './products-filter.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './products-filter.component.css',
})
export class ProductsFilterComponent {
  protected readonly products = PRODUCTS;
  protected readonly categories = [...new Set(PRODUCTS.map((product) => product.category))];
  protected readonly search = signal('');
  protected readonly category = signal('');

  // computed recalcule à la lecture quand un critère change; aucun état filtré à synchroniser.
  protected readonly filteredProducts = computed(() => {
    const query = this.search().trim().toLocaleLowerCase();
    const category = this.category();
    return this.products.filter((product) =>
      (!category || product.category === category) &&
      product.name.toLocaleLowerCase().includes(query)
    );
  });

  protected reset(): void {
    this.search.set('');
    this.category.set('');
  }
}
