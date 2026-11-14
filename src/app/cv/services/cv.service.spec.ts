import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { CvService } from './cv.service';
import { API } from '../../../config/api.config';

describe('CvService', () => {
  let service: CvService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CvService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('cherche le prénom affiché et le nom via le filtre serveur', () => {
    // « bensalah hassen » correspond à firstname=bensalah, name=hassen.
    service.selectByName('bensa').subscribe((cvs) => {
      expect(cvs[0].firstname).toBe('bensalah');
    });
    const request = http.expectOne((req) => req.url === API.cv);
    expect(JSON.parse(request.request.params.get('filter')!)).toEqual({
      where: {
        or: [
          { name: { like: '%bensa%' } },
          { firstname: { like: '%bensa%' } },
        ],
      },
    });
    request.flush([{ id: 1369, firstname: 'bensalah', name: 'hassen' }]);
  });
});
