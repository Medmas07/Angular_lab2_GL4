import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, of, startWith, switchMap, tap } from 'rxjs';
import { CvService } from '../services/cv.service';
import { Cv } from '../model/cv';
import { CvCardComponent } from '../cv-card/cv-card.component';

@Component({
  selector: 'app-autocomplete',
  templateUrl: './autocomplete.component.html',
  styleUrls: ['./autocomplete.component.css'],
  imports: [ReactiveFormsModule, AsyncPipe, CvCardComponent],
})
export class AutocompleteComponent {
  private readonly service = inject(CvService);
  readonly search = new FormControl('', { nonNullable: true });
  protected readonly selected = signal<Cv | null>(null);
  protected readonly error = signal(false);

  // debounce évite un HTTP par frappe; distinct ignore les valeurs répétées.
  // switchMap désabonne l'ancienne requête, donc une réponse tardive ne remplace pas la nouvelle.
  readonly results$ = this.search.valueChanges.pipe(
    startWith(''),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((value) => {
      const query = value.trim();
      if (!query) return of([]);
      this.error.set(false);
      return this.service.selectByName(query).pipe(
        catchError(() => { this.error.set(true); return of([] as Cv[]); }),
      );
    }),
  );

  protected select(cv: Cv): void {
    this.selected.set(cv);
    this.service.selectCv(cv);
  }
}
