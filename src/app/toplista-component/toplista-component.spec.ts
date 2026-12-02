import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToplistaComponent } from './toplista-component';

describe('ToplistaComponent', () => {
  let component: ToplistaComponent;
  let fixture: ComponentFixture<ToplistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToplistaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ToplistaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
