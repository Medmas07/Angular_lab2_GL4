import { TestBed } from '@angular/core/testing';
import { ProductsFilterComponent } from './products-filter.component';

describe('ProductsFilter', () => {
  it('combine les critères, conserve la recherche et réinitialise les deux', () => {
    const fixture = TestBed.createComponent(ProductsFilterComponent);
    const component = fixture.componentInstance as any;
    component.search.set('angular');
    component.category.set('Technology');
    expect(component.filteredProducts().map((p: any) => p.name)).toEqual(['Learning Angular']);
    component.category.set('Physics');
    expect(component.search()).toBe('angular');
    expect(component.filteredProducts()).toEqual([]);
    component.reset();
    expect(component.filteredProducts().length).toBe(component.products.length);
  });
});
