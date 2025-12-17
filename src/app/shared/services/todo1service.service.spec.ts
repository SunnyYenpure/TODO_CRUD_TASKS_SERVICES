import { TestBed } from '@angular/core/testing';

import { Todo1serviceService } from './todo1service.service';

describe('Todo1serviceService', () => {
  let service: Todo1serviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todo1serviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
