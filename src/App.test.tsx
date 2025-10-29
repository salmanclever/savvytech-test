import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('should render the main application header', () => {
    render(<App />);
    
    // Check for the header text from ItemManagement
    expect(screen.getByText(/SavvyTech/i)).toBeInTheDocument();
    expect(screen.getByText(/List Manager/i)).toBeInTheDocument();
  });
});
