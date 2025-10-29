import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ItemForm } from './ItemForm';
import { type Item } from '../../../types';

describe('ItemForm', () => {
  const user = userEvent.setup();
  
  it('should render in "Create" mode by default', () => {
    render(<ItemForm onSubmit={() => {}} onCancel={() => {}} />);
    
    expect(screen.getByRole('button', { name: /create item/i })).toBeInTheDocument();
  });

  it('should render in "Update" mode with default values', () => {
    const mockItem: Item = {
      id: '1',
      title: 'Edit Me',
      subtitle: 'Edit Sub',
      createdAt: 123,
    };
    render(<ItemForm onSubmit={() => {}} onCancel={() => {}} defaultValues={mockItem} />);
    
    expect(screen.getByRole('button', { name: /update item/i })).toBeInTheDocument();
    expect(screen.getByLabelText<HTMLInputElement>('Title').value).toBe('Edit Me');
    expect(screen.getByLabelText<HTMLInputElement>('Subtitle').value).toBe('Edit Sub');
  });

  it('should show validation errors on submit', async () => {
    render(<ItemForm onSubmit={() => {}} onCancel={() => {}} />);
    
    await user.click(screen.getByRole('button', { name: /create item/i }));
    
    expect(await screen.findByText('Title must be at least 3 characters long')).toBeInTheDocument();
    expect(await screen.findByText('Subtitle must be at least 5 characters long')).toBeInTheDocument();
  });

  it('should call onSubmit with form data for a valid submission', async () => {
    const handleSubmit = vi.fn();
    render(<ItemForm onSubmit={handleSubmit} onCancel={() => {}} />);
    
    await user.type(screen.getByLabelText('Title'), 'Valid Title');
    await user.type(screen.getByLabelText('Subtitle'), 'Valid Subtitle');
    await user.click(screen.getByRole('button', { name: /create item/i }));
    
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          title: 'Valid Title',
          subtitle: 'Valid Subtitle',
        },
        expect.anything() // react-hook-form event
      );
    });
  });

  it('should call onCancel when cancel button is clicked', async () => {
    const handleCancel = vi.fn();
    render(<ItemForm onSubmit={() => {}} onCancel={handleCancel} />);
    
    await user.click(screen.getByRole('button', { name: /cancel/i }));
    expect(handleCancel).toHaveBeenCalledTimes(1);
  });
});

