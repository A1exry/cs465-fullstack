// /app_admin/src/app/utils/jwt-inspector.specs.ts
import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { HTTP_INTERCEPTORS, HttpClient, HttpRequest } from '@angular/common/http';

import { JwtInterceptor } from './jwt-interceptor';

// Mock AuthenticationService with minimal surface
class MockAuthService {
  private token: string | null = 'mock.jwt.token';
  isLoggedIn() { return !!this.token; }
  getToken() { return this.token ?? ''; }
}

describe('JwtInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
        { provide: (class {} as any), useClass: MockAuthService }, // no-op to avoid DI error
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should attach Authorization header for non-auth requests when logged in', () => {
    http.get('/api/trips').subscribe();
    const req = httpMock.expectOne('/api/trips');
    expect(req.request.headers.has('Authorization')).toBeTrue();
    req.flush({});
  });

  it('should NOT attach Authorization header for /login', () => {
    http.post('/api/login', { email: 'a@b.com', password: 'x' }).subscribe();
    const req = httpMock.expectOne('/api/login');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ token: 'x' });
  });

  it('should NOT attach Authorization header for /register', () => {
    http.post('/api/register', { name: 'A', email: 'a@b.com', password: 'x' }).subscribe();
    const req = httpMock.expectOne('/api/register');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ token: 'y' });
  });
});