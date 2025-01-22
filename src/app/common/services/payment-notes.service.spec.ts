import { TestBed } from '@angular/core/testing';

import { PaymentNotesService } from './payment-notes.service';

describe('PaymentNotesService', () => {
  let service: PaymentNotesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaymentNotesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
