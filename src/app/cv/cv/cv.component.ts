import { Component, ChangeDetectionStrategy, computed, inject } from "@angular/core";
import { httpResource } from "@angular/common/http";
import { API } from "../../../config/api.config";
import { Cv } from "../model/cv";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "@openng/ngx-toastr";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";
@Component({
    selector: "app-cv",
    templateUrl: "./cv.component.html",
    styleUrls: ["./cv.component.css"],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent, CvCardComponent, EmbaucheComponent, UpperCasePipe, DatePipe]
})
export class CvComponent {
  private logger = inject(LoggerService);
  private toastr = inject(ToastrService);
  private cvService = inject(CvService);

  // CvTech lit simplement une liste HTTP: httpResource fournit valeur/attente/erreur.
  // Les opérations avec effets (embauche, ajout, suppression) gardent leurs services.
  readonly cvResource = httpResource<Cv[]>(() => API.cv, { defaultValue: [] });
  readonly cvs = computed(() => this.cvResource.error()
    ? this.cvService.getFakeCvs() : this.cvResource.value());
  readonly selectedCv = this.cvService.selectedCv;

  date = new Date();

  constructor() {
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }
}
