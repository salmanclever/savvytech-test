import { render, screen } from '@testing-library/react';
import { ItemList } from './ItemList';
import { type Item } from '../../../types';

const mockItems: Item[] = [
  { id: '1', title: 'Old Item', subtitle: 'Sub 1', createdAt: 1000 },
  { id: '2', title: 'New Item', subtitle: 'Sub 2', createdAt: 2000 },
];

describe('ItemList', () => {
  it('should render the empty state message when no items are provided', () => {
    render(<ItemList items={[]} onEdit={() => {}} onDelete={() => {}} />);
    
    expect(screen.getByText('Your list is empty!')).toBeInTheDocument();
  });

  it('should render a list of items', () => {
    render(<ItemList items={mockItems} onEdit={() => {}} onDelete={() => {}} />);
    
    expect(screen.getByText('Old Item')).toBeInTheDocument();
    expect(screen.getByText('New Item')).toBeInTheDocument();
    expect(screen.queryByText('Your list is empty!')).not.toBeInTheDocument();
  });

  it('should render items sorted by most recent (createdAt desc)', () => {
    render(<ItemList items={mockItems} onEdit={() => {}} onDelete={() => {}} />);
    
    const items = screen.getAllByRole('heading', { level: 3 }); // Our H3 titles
    

    expect(items[0].textContent).toBe('New Item');
    expect(items[1].textContent).toBe('Old Item');
  });
});
