import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LowStockInventoryComponent } from './low-stock-inventory.component';

describe('LowStockInventoryComponent', () => {
  let component: LowStockInventoryComponent;
  let fixture: ComponentFixture<LowStockInventoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LowStockInventoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LowStockInventoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
