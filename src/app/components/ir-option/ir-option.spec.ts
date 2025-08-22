import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IrOption } from './ir-option';

describe('IrOption', () => {
  let component: IrOption;
  let fixture: ComponentFixture<IrOption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IrOption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IrOption);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
