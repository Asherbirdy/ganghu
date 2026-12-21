import { TestBed } from '@angular/core/testing'
import List from './list'

describe('List', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [List],
    }).compileComponents()
  })

  it('should create the list page', () => {
    const fixture = TestBed.createComponent(List)
    expect(fixture.componentInstance).toBeTruthy()
  })
})
