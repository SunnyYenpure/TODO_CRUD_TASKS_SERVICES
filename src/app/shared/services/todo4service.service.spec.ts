import { TestBed } from '@angular/core/testing';

import { Todo4serviceService } from './todo4service.service';

describe('Todo4serviceService', () => {
  let service: Todo4serviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todo4serviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
