import { CategoryPipe } from './category.pipe';

describe('CategoryPipe', () => {
  const pipe = new CategoryPipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('maps categories regardless of capitalization', () => {
    expect(pipe.transform('Front-end')).toBe('code');
    expect(pipe.transform('Back-end')).toBe('computer');
  });
});
