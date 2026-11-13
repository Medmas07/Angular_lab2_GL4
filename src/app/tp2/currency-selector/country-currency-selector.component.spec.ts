import { TestBed } from '@angular/core/testing';
import { CountryCurrencySelectorComponent } from './country-currency-selector.component';

describe('CurrencySelector', () => {
  it('conserve une monnaie acceptée et remplace une monnaie refusée', () => {
    const fixture = TestBed.createComponent(CountryCurrencySelectorComponent);
    const component = fixture.componentInstance as any;
    component.currency.set('USD');
    component.selectCountry('France');
    expect(component.currency()).toBe('USD');
    component.selectCountry('Tunisia');
    component.currency.set('DIN');
    component.selectCountry('France');
    expect(component.currency()).toBe('EUR');
    component.selectCountry('UAE');
    expect(component.currency()).toBe('EUR');
  });
});
