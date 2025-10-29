import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ItemCard } from './ItemCard';
import { type Item } from '../../../types';

const mockItem: Item = {
  id: '1',
  title: 'Test Title',
  subtitle: 'Test Subtitle',
  createdAt: 1698402600000, // Fixed date
};

describe('ItemCard', () => {
  it('should render item details', () => {
    render(<ItemCard item={mockItem} onEdit={() => {}} onDelete={() => {}} />);
    
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
    expect(screen.getByText(/October 27, 2023/)).toBeInTheDocument();
  });

  it('should call onEdit with the item when edit button is clicked', async () => {
    const user = userEvent.setup();
    const handleEdit = vi.fn();
    render(<ItemCard item={mockItem} onEdit={handleEdit} onDelete={() => {}} />);
    
    const editButton = screen.getByRole('button', { name: /edit test title/i });
    await user.click(editButton);
    
    expect(handleEdit).toHaveBeenCalledWith(mockItem);
  });

  it('should call onDelete with the item id when delete button is clicked', async () => {
    const user = userEvent.setup();
    const handleDelete = vi.fn();
    render(<ItemCard item={mockItem} onEdit={() => {}} onDelete={handleDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete test title/i });
    await user.click(deleteButton);
    
    expect(handleDelete).toHaveBeenCalledWith('1');
  });
});
