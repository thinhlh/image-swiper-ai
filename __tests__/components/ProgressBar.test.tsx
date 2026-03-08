import React from 'react';
import { render } from '@testing-library/react-native';
import { ProgressBar } from '../../src/components/ProgressBar';

describe('ProgressBar', () => {
  it('shows remaining count', () => {
    const { getByText } = render(<ProgressBar current={5} total={120} />);
    expect(getByText('115 of 120 remaining')).toBeTruthy();
  });

  it('shows "All done!" when current equals total', () => {
    const { getByText } = render(<ProgressBar current={120} total={120} />);
    expect(getByText('All done!')).toBeTruthy();
  });

  it('shows "All done!" when current exceeds total', () => {
    const { getByText } = render(<ProgressBar current={125} total={120} />);
    expect(getByText('All done!')).toBeTruthy();
  });

  it('renders nothing when total is 0', () => {
    const { toJSON } = render(<ProgressBar current={0} total={0} />);
    expect(toJSON()).toBeNull();
  });
});
