import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MockBuilder, MockInstance, MockRender, ngMocks } from 'ng-mocks';
import { AddPostDialogComponent } from './add-post-dialog';
import { PostsStore } from '../../store/posts/posts.store';

describe('AddPostDialogComponent', () => {
  const store = {
    setIsModalVisible: jest.fn(),
    createPost: jest.fn(),
  };

  MockInstance.scope();

  beforeEach(async () => {
    jest.clearAllMocks();
    MockInstance(PostsStore, () => store);

    await MockBuilder(AddPostDialogComponent)
      .keep(ReactiveFormsModule)
      .provide({ provide: FormBuilder, useValue: new FormBuilder() });

    MockRender(AddPostDialogComponent);
  });

  it('disables submit until title and content are valid', () => {
    const component = ngMocks.findInstance(AddPostDialogComponent);

    expect(component.form.invalid).toBe(true);
    component.form.setValue({ title: 'ab', content: '' });
    expect(component.form.invalid).toBe(true);

    component.form.setValue({ title: 'Valid title', content: 'Valid content' });
    expect(component.form.valid).toBe(true);
  });

  it('creates a trimmed post and closes the dialog', () => {
    const component = ngMocks.findInstance(AddPostDialogComponent);
    component.form.setValue({ title: '  Valid title  ', content: '  Valid content  ' });

    component.submit();

    expect(store.createPost).toHaveBeenCalledWith({
      title: 'Valid title',
      content: 'Valid content',
    });
    expect(store.setIsModalVisible).toHaveBeenCalledWith(false);
    expect(component.visible()).toBe(false);
  });

  it('does not create a post when the form is invalid', () => {
    const component = ngMocks.findInstance(AddPostDialogComponent);
    component.submit();

    expect(store.createPost).not.toHaveBeenCalled();
    expect(component.form.controls.title.touched).toBe(true);
  });
});
