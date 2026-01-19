import React from 'react';
import { render } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

describe('HomeScreen', () => {
  it('renders feed title and posts', () => {
    const { getByText } = render(<HomeScreen />);

    expect(getByText('demo_artist')).toBeTruthy();
    expect(getByText('Primeiro post do SketchGram!')).toBeTruthy();
  });
});
