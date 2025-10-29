import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  it('should render a label and link it to the input', () => {
    render(<Input label="Username" name="username" />);
    
    // getByLabelText finds the input associated with the label
    const input = screen.getByLabelText('Username');
    expect(input).toBeInTheDocument();
  });

  it('should allow user to type', async () => {
    const user = userEvent.setup();
    render(<Input label="Username" name="username" />);
    
    const input = screen.getByLabelText<HTMLInputElement>('Username');
    await user.type(input, 'john.doe');
    
    expect(input.value).toBe('john.doe');
  });

  it('should display an error message', () => {
    render(<Input label="Email" name="email" error="Invalid email" />);
    
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
    // Check ARIA attributes for accessibility
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });
});
