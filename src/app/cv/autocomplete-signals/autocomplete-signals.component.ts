import { Component, inject, signal } from '@angular/core';
import { HttpParams, httpResource } from '@angular/common/http';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { API } from '../../../config/api.config';
import { Cv } from '../model/cv';
import { CvCardComponent } from '../cv-card/cv-card.component';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-autocomplete-signals',
  templateUrl: './autocomplete-signals.component.html',
  imports: [CvCardComponent],
})
export class AutocompleteSignalsComponent {
  private readonly service = inject(CvService);
  protected readonly search = signal('');
  protected readonly selected = signal<Cv | null>(null);
  // La petite interop RxJS sert seulement à temporiser la saisie.
  protected readonly query = toSignal(toObservable(this.search).pipe(
    debounceTime(300), distinctUntilChanged(),
  ), { initialValue: '' });

  // httpResource suit query, annule la requête précédente et expose loading/error/value.
  // undefined évite une recherche serveur lorsque le champ est vide.
  protected readonly results = httpResource<Cv[]>(() => {
    const name = this.query().trim();
    if (!name) return undefined;
    const filter = JSON.stringify({ where: { name: { like: `%${name}%` } } });
    return { url: API.cv, params: new HttpParams().set('filter', filter) };
  }, { defaultValue: [] });

  protected select(cv: Cv): void {
    this.selected.set(cv);
    this.service.selectCv(cv);
  }
}
