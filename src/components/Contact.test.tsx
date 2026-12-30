import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contact from './Contact';

// Use vi.hoisted to define mock at the right time
const { mockSend } = vi.hoisted(() => ({
  mockSend: vi.fn()
}));

// Mock emailjs properly with default export
vi.mock('@emailjs/browser', () => ({
  default: {
    send: mockSend
  },
  send: mockSend
}));

import emailjs from '@emailjs/browser';

describe('Contact Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock environment variables
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'test_service');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'test_template');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'test_key');
  });

  it('renders section with title', () => {
    render(<Contact />);
    
    expect(screen.getByText('Get In Touch')).toBeInTheDocument();
    expect(screen.getByText('Let\'s build something amazing together. I\'m always excited to discuss new projects and opportunities.')).toBeInTheDocument();
  });

  it('renders form with all fields', () => {
    render(<Contact />);
    
    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Message')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  it('updates form state on input change', () => {
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    
    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(messageInput).toHaveValue('Hello world');
  });

  it('shows validation error when submitting empty form', async () => {
    render(<Contact />);
    
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitButton);
    
    // Form should not submit (required fields prevent submission)
    await waitFor(() => {
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  it('submits form successfully with valid data', async () => {
    mockSend.mockResolvedValue({ status: 200 });
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    // Should show loading state
    expect(screen.getByRole('button', { name: /Sending.../i })).toBeInTheDocument();
    
    await waitFor(() => {
      expect(mockSend).toHaveBeenCalledWith(
        'test_service',
        'test_template',
        {
          from_name: 'John Doe',
          from_email: 'john@example.com',
          message: 'Hello world',
          to_name: 'Alex Chen'
        },
        'test_key'
      );
    });
    
    // Should show success message
    await waitFor(() => {
      expect(screen.getByText(/Message sent successfully/)).toBeInTheDocument();
    });
    
    // Form should be reset
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
  });

  it('shows error message when emailjs fails', async () => {
    mockSend.mockRejectedValue(new Error('Network error'));
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Failed to send message/)).toBeInTheDocument();
    });
  });

  it('shows error when emailjs config is missing', async () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', '');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', '');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', '');
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Email service not configured/)).toBeInTheDocument();
    });
  });

  it('disables form inputs during loading', async () => {
    let resolveSend: (value: unknown) => void;
    mockSend.mockImplementation(() => new Promise(resolve => { resolveSend = resolve; }));
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    // Inputs should be disabled during loading
    expect(nameInput).toBeDisabled();
    expect(emailInput).toBeDisabled();
    expect(messageInput).toBeDisabled();
    expect(submitButton).toBeDisabled();
    
    resolveSend!({ status: 200 });
    
    await waitFor(() => {
      expect(screen.getByText(/Message sent successfully/)).toBeInTheDocument();
    });
  });

  it('renders success animation', async () => {
    mockSend.mockResolvedValue({ status: 200 });
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/✓ Message sent successfully/)).toBeInTheDocument();
    });
  });

  it('renders error animation', async () => {
    mockSend.mockRejectedValue(new Error('Network error'));
    
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Hello world' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/✕ Failed to send message/)).toBeInTheDocument();
    });
  });

  it('has proper accessibility attributes', () => {
    render(<Contact />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    
    expect(nameInput).toBeRequired();
    expect(emailInput).toBeRequired();
    expect(messageInput).toBeRequired();
    expect(nameInput).toHaveAttribute('type', 'text');
    expect(emailInput).toHaveAttribute('type', 'email');
    expect(messageInput).toHaveAttribute('name', 'message');
  });
});