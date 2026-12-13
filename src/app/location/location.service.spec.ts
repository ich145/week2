import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { LocationService } from './location.service';

describe('LocationService', () => {
  let service: LocationService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(LocationService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('sends location updates with the private share key', () => {
    service.updateLocation('secret', 12.34, 56.78).subscribe();

    const request = httpTestingController.expectOne(environment.locationApiUrl);
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('Authorization')).toBe('Bearer secret');
    expect(request.request.body).toEqual({
      latitude: 12.34,
      longitude: 56.78,
    });
    request.flush({ success: true });
  });

  it('reads the latest shared location', () => {
    const location = {
      latitude: 12.34,
      longitude: 56.78,
      updatedAt: '2026-11-28T06:00:00Z',
    };
    let result: typeof location | undefined;

    service.getLocation('secret').subscribe((value) => {
      result = value;
    });

    const request = httpTestingController.expectOne(environment.locationApiUrl);
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer secret');
    request.flush({ success: true, location });
    expect(result).toEqual(location);
  });

  it('deletes the shared location when sharing stops', () => {
    service.stopSharing('secret').subscribe();

    const request = httpTestingController.expectOne(environment.locationApiUrl);
    expect(request.request.method).toBe('DELETE');
    expect(request.request.headers.get('Authorization')).toBe('Bearer secret');
    request.flush({ success: true });
  });
});
