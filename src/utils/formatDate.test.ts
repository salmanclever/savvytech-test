import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('should format a timestamp into a readable US English date', () => {

    const date = new Date('2023-10-27T10:30:00Z');
    const timestampToTest = date.getTime();

    const formatted = formatDate(timestampToTest);

    // We check for parts, as the exact string can vary by timezone
    expect(formatted).toContain('October 27, 2023');
    expect(formatted).toContain('M'); // AM/PM
  });
});
