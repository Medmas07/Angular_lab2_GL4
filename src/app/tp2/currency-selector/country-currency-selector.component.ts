import { Component, computed, linkedSignal, signal } from '@angular/core';
import { countries } from '../data/countries';

@Component({
  selector: 'app-country-currency-selector',
  imports: [],
  templateUrl: './country-currency-selector.component.html',
  styleUrl: './country-currency-selector.component.css',
})
export class CountryCurrencySelectorComponent {
  protected readonly countries = countries;
  protected readonly country = signal(countries[0]);
  protected readonly currencies = computed(() => this.country().acceptedCurrencies);

  // linkedSignal conserve le choix précédent s'il reste accepté par le nouveau pays.
  // Sinon, sa valeur est recalculée depuis la liste des monnaies disponibles.
  protected readonly currency = linkedSignal<string[], string>({
    source: this.currencies,
    computation: (available, previous) =>
      previous && available.includes(previous.value) ? previous.value : available[0],
  });

  protected selectCountry(name: string): void {
    const next = this.countries.find((country) => country.name === name);
    if (next) this.country.set(next);
  }
}
