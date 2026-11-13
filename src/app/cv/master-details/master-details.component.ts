import { Component, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink, RouterOutlet } from '@angular/router';
import { API } from '../../../config/api.config';
import { Cv } from '../model/cv';
import { CvService } from '../services/cv.service';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-master-details-cv',
  imports: [RouterLink, RouterOutlet, ItemComponent],
  templateUrl: './master-details.component.html',
})
export class MasterDetailsCvComponent {
  private readonly service = inject(CvService);
  // La liste est une simple lecture HTTP: httpResource expose valeur, attente et erreur
  // sans abonnement manuel. Les actions de mutation restent dans CvService.
  protected readonly cvs = httpResource<Cv[]>(() => API.cv, { defaultValue: [] });
  protected readonly fallback = this.service.getFakeCvs();
}
