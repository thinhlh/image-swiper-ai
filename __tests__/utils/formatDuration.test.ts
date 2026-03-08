import { formatDuration } from '../../src/utils/formatDuration';

describe('formatDuration', () => {
  it('formats 0 seconds', () => {
    expect(formatDuration(0)).toBe('0:00');
  });

  it('formats seconds under 1 minute', () => {
    expect(formatDuration(59)).toBe('0:59');
  });

  it('formats exactly 1 minute', () => {
    expect(formatDuration(60)).toBe('1:00');
  });

  it('formats 1 minute 23 seconds', () => {
    expect(formatDuration(83)).toBe('1:23');
  });

  it('formats 59 minutes 59 seconds', () => {
    expect(formatDuration(3599)).toBe('59:59');
  });

  it('formats exactly 1 hour', () => {
    expect(formatDuration(3600)).toBe('1:00:00');
  });

  it('formats 1 hour 30 minutes 45 seconds', () => {
    expect(formatDuration(5445)).toBe('1:30:45');
  });
});
