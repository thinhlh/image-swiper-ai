import React from 'react';
import { render } from '@testing-library/react-native';
import { EmptyState } from '../../src/components/EmptyState';

describe('EmptyState', () => {
  it('renders the heading', () => {
    const { getByText } = render(<EmptyState />);
    expect(getByText('All done!')).toBeTruthy();
  });

  it('renders the emoji', () => {
    const { getByText } = render(<EmptyState />);
    expect(getByText('✅')).toBeTruthy();
  });

  it('renders descriptive subtext', () => {
    const { getByText } = render(<EmptyState />);
    expect(getByText(/Recently Deleted/)).toBeTruthy();
  });
});
