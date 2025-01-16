import { TestBed } from '@angular/core/testing';

import { LowStockInventoryService } from './low-stock-inventory.service';

describe('LowStockInventoryService', () => {
  let service: LowStockInventoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LowStockInventoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
