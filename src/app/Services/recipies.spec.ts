import { TestBed } from '@angular/core/testing';

import { Recipies } from './recipies';

describe('Recipies', () => {
  let service: Recipies;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Recipies);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
