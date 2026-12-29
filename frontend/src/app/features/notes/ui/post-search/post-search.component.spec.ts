import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockBuilder, MockInstance, MockRender, ngMocks } from 'ng-mocks';
import { PostSearchComponent } from './post-search.component';
import { PostsStore } from '../../data-access/posts.store';

describe('PostSearchComponent', () => {
  const store = {
    searchQuery: signal(''),
    setSearchQuery: jest.fn(),
  };

  MockInstance.scope();

  beforeEach(async () => {
    jest.clearAllMocks();
    store.searchQuery.set('');
    MockInstance(PostsStore, () => store);

    await MockBuilder(PostSearchComponent).keep(FormsModule);
  });

  it('updates the search query in the store when typing', () => {
    const fixture = MockRender(PostSearchComponent);
    const input = ngMocks.find('input').nativeElement as HTMLInputElement;

    input.value = 'Angular';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(store.setSearchQuery).toHaveBeenCalledWith('Angular');
  });

  it('clears the search query from the clear button', () => {
    store.searchQuery.set('Angular');
    const fixture = MockRender(PostSearchComponent);
    fixture.detectChanges();

    ngMocks.click('button.clear-search-button');

    expect(store.setSearchQuery).toHaveBeenCalledWith('');
  });
});
