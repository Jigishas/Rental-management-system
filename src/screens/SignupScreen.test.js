import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SignupScreen from './SignupScreen';

describe('SignupScreen', () => {
  beforeAll(() => {
    global.alert = jest.fn();
  });

  it('renders correctly', () => {
    const { getByPlaceholderText, getByText } = render(<SignupScreen />);
    expect(getByPlaceholderText('Username')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
    expect(getByText('Sign Up')).toBeTruthy();
  });

  it('calls onSignup when sign up button is pressed', () => {
    const onSignupMock = jest.fn();
    const { getByText } = render(<SignupScreen onSignup={onSignupMock} />);
    fireEvent.press(getByText('Sign Up'));
    expect(onSignupMock).toHaveBeenCalled();
  });
});
