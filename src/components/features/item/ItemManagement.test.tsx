import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ItemManagement } from './ItemManagement';

// Mock the uuid import
vi.mock('uuid', () => ({
  v4: () => 'mock-uuid-123',
}));

describe('ItemManagement (Integration Test)', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    // Clear localStorage and reset mocks before each test
    window.localStorage.clear();
    vi.clearAllMocks();
    
    // Default window.confirm to 'true'
    vi.spyOn(window, 'confirm').mockReturnValue(true);
  });

  it('should perform a full Create, Edit, and Delete flow', async () => {
    render(<ItemManagement />);

    // --- 1. Initial State ---
    expect(screen.getByText('Your list is empty!')).toBeInTheDocument();
    const createButton = screen.getByRole('button', { name: /create new item/i });

    // --- 2. Create Flow ---
    await user.click(createButton);
    
    // Modal appears
    // Find by role 'heading' to distinguish from the button
    const modalTitle = await screen.findByRole('heading', { name: 'Create New Item' });
    expect(modalTitle).toBeInTheDocument();
    
    // Fill form
    const titleInput = screen.getByLabelText('Title');
    const subtitleInput = screen.getByLabelText('Subtitle');
    await user.type(titleInput, 'My First Item');
    await user.type(subtitleInput, 'This is a subtitle');
    
    // Submit form
    await user.click(screen.getByRole('button', { name: 'Create Item' }));

    // Modal disappears - **FIXED ASSERTION**
    // We must re-query the DOM to check for disappearance.
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'Create New Item' })).not.toBeInTheDocument();
    });

    // Item appears in the list
    expect(screen.getByText('My First Item')).toBeInTheDocument();
    expect(screen.getByText('This is a subtitle')).toBeInTheDocument();
    expect(screen.queryByText('Your list is empty!')).not.toBeInTheDocument();

    // --- 3. Edit Flow ---
    const editButton = screen.getByRole('button', { name: /edit my first item/i });
    await user.click(editButton);

    // Modal appears for editing
    const editModalTitle = await screen.findByRole('heading', { name: 'Edit Item' });
    expect(editModalTitle).toBeInTheDocument();

    // Inputs are pre-filled
    const titleInputEdit = screen.getByLabelText<HTMLInputElement>('Title');
    expect(titleInputEdit.value).toBe('My First Item');
    
    // Change title
    await user.clear(titleInputEdit);
    await user.type(titleInputEdit, 'My Updated Item');

    // Submit update
    await user.click(screen.getByRole('button', { name: 'Update Item' }));
    
    // Modal disappears - **FIXED ASSERTION**
    // We must re-query the DOM here as well.
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'Edit Item' })).not.toBeInTheDocument();
    });

    // List is updated
    expect(screen.queryByText('My First Item')).not.toBeInTheDocument();
    expect(screen.getByText('My Updated Item')).toBeInTheDocument();

    // --- 4. Delete Flow ---
    const deleteButton = screen.getByRole('button', { name: /delete my updated item/i });
    await user.click(deleteButton);
    
    // Check that window.confirm was called
    expect(window.confirm).toHaveBeenCalledWith(
      'Are you sure you want to delete this item? This action cannot be undone.'
    );

    // Item is removed from the list
    await waitFor(() => {
      expect(screen.queryByText('My Updated Item')).not.toBeInTheDocument();
    });
    
    // Empty state reappears
    expect(screen.getByText('Your list is empty!')).toBeInTheDocument();
  });
});

