import { TestBed } from '@angular/core/testing';

import { MemoApiService } from './memo.api.service';

describe('CardV2Service', () => {
  let service: MemoApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MemoApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
