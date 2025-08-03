import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LoginScreen from './LoginScreen';

describe('LoginScreen', () => {
  beforeAll(() => {
    global.alert = jest.fn();
  });

  it('renders correctly', () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);
    expect(getByPlaceholderText('Username')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByText('Log In')).toBeTruthy();
  });

  it('calls onLogin when login button is pressed', () => {
    const onLoginMock = jest.fn();
    const { getByText } = render(<LoginScreen onLogin={onLoginMock} />);
    fireEvent.press(getByText('Log In'));
    expect(onLoginMock).toHaveBeenCalled();
  });
});
