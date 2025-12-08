import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonSiderbar } from './button-siderbar';

describe('ButtonSiderbar', () => {
  let component: ButtonSiderbar;
  let fixture: ComponentFixture<ButtonSiderbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonSiderbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonSiderbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
