import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SpaceXApiService } from './spacexapi.service';

describe('SpaceXApiService', () => {
  let service: SpaceXApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(SpaceXApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
