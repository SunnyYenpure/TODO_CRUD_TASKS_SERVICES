import { TestBed } from '@angular/core/testing';

import { Todo2serviceService } from './todo2service.service';

describe('Todo2serviceService', () => {
  let service: Todo2serviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todo2serviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
