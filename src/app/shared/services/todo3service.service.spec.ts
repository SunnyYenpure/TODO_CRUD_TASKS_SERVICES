import { TestBed } from '@angular/core/testing';

import { Todo3serviceService } from './todo3service.service';

describe('Todo3serviceService', () => {
  let service: Todo3serviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todo3serviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
