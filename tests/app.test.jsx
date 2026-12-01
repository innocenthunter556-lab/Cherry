import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from '../App.jsx';

// three.js needs WebGL, which jsdom cannot provide. The hero canvas is not
// under test here, so replace the lazy module with an empty component.
vi.mock('../Hero3D.jsx', () => ({ default: () => null }));

const WA_BASE = 'https://wa.me/917396009883?text=';

beforeEach(() => {
  window.open.mockClear();
});

describe('Sri Sai Boutique — home view', () => {
  it('renders the hero, all collections, and contact details', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Elegance, Tailored to You/ })).toBeTruthy();

    // Seven collection tiles, each labelled with its style count.
    const tiles = screen.getAllByRole('button', { name: /\d+ Styles$/ });
    expect(tiles).toHaveLength(7);
    expect(tiles.some((t) => t.textContent.includes('Bridal Collection'))).toBe(true);
    expect(tiles.some((t) => t.textContent.includes('Maggam Work'))).toBe(true);

    expect(screen.getByText('8GQP+RHG, Durga Nagar, Kharmanghat, Telangana 500079')).toBeTruthy();
    expect(screen.getByText('+91 73960 09883')).toBeTruthy();
    expect(screen.getByText('chpavani5607@gmail.com')).toBeTruthy();

    // Every WhatsApp CTA must deep-link to the boutique number.
    const floating = screen.getByRole('link', { name: 'Order on WhatsApp' });
    expect(floating.getAttribute('href').startsWith(WA_BASE)).toBe(true);
    const orderNow = screen.getByRole('link', { name: /Order Now/ });
    expect(orderNow.getAttribute('href').startsWith(WA_BASE)).toBe(true);
  });
});

describe('Sri Sai Boutique — click-through', () => {
  it('walks collection → product → cart → wishlist → track order → home', () => {
    render(<App />);

    // --- Collection page -------------------------------------------------
    fireEvent.click(screen.getByRole('button', { name: /Bridal Collection/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Bridal Collection' })).toBeTruthy();
    expect(screen.getByText(/8 styles available/)).toBeTruthy();
    // 8 product cards, each with its own ADD TO CART button.
    expect(screen.getAllByRole('button', { name: /ADD TO CART/ })).toHaveLength(8);

    // --- Product page -----------------------------------------------------
    fireEvent.click(screen.getByRole('heading', { name: 'Bridal Lehengas' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Bridal Lehengas' })).toBeTruthy();
    expect(screen.getByText('₹15,000')).toBeTruthy(); // formatINR with en-IN grouping

    // Pick a size, then add to cart; the main CTA (first in DOM order) flips state.
    fireEvent.click(screen.getByRole('button', { name: '38' }));
    fireEvent.click(screen.getAllByRole('button', { name: /ADD TO CART/ })[0]);
    expect(screen.getByRole('button', { name: /IN CART · 1/ })).toBeTruthy();

    // Wishlist toggle fills the heart and bumps the nav badge.
    fireEvent.click(screen.getAllByRole('button', { name: 'Toggle wishlist' })[0]);
    // Desktop and mobile nav both carry a badge; check the first.
    expect(screen.getAllByRole('button', { name: 'Open wishlist' })[0].textContent).toBe('1');

    // Custom-design CTA is a WhatsApp deep link too.
    const custom = screen.getByRole('link', { name: /Request Custom Design/i });
    expect(custom.getAttribute('href').startsWith(WA_BASE)).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: /Back to Bridal Collection/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Bridal Collection' })).toBeTruthy();

    // --- Cart drawer -------------------------------------------------------
    // While closed, the drawer is inert + aria-hidden, so its controls are not reachable.
    expect(screen.queryByRole('button', { name: 'Close cart' })).toBeNull();

    fireEvent.click(screen.getAllByRole('button', { name: 'Open cart' })[0]);
    const drawer = screen.getByRole('heading', { level: 3, name: 'Your Order' }).closest('div.fixed');
    expect(within(drawer).getByText('BRIDAL COLLECTION · SIZE 38')).toBeTruthy();
    expect(within(drawer).getByText('Bridal Lehengas')).toBeTruthy();
    // Line total and estimated total both show the figure.
    expect(within(drawer).getAllByText('₹15,000')).toHaveLength(2);

    // Quantity controls drive the line total.
    fireEvent.click(within(drawer).getByRole('button', { name: '+' }));
    expect(within(drawer).getAllByText('₹30,000')).toHaveLength(2);
    fireEvent.click(within(drawer).getByRole('button', { name: '-' }));
    expect(within(drawer).getAllByText('₹15,000')).toHaveLength(2);

    const checkout = within(drawer).getByRole('link', { name: /Checkout on WhatsApp/i });
    expect(checkout.getAttribute('href').startsWith(WA_BASE)).toBe(true);
    expect(decodeURIComponent(checkout.getAttribute('href'))).toContain('Bridal Lehengas (Size 38) x1 - ₹15,000');

    fireEvent.click(within(drawer).getByRole('button', { name: 'Remove item' }));
    expect(within(drawer).getByText(/Your cart is empty/)).toBeTruthy();
    fireEvent.click(within(drawer).getByRole('button', { name: 'Close cart' }));
    expect(screen.queryByRole('button', { name: 'Close cart' })).toBeNull();

    // --- Wishlist page ---------------------------------------------------
    fireEvent.click(screen.getAllByRole('button', { name: 'Open wishlist' })[0]);
    expect(screen.getByRole('heading', { level: 1, name: 'Your Wishlist' })).toBeTruthy();
    expect(screen.getByText('1 saved piece')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Bridal Lehengas' })).toBeTruthy();

    // Removing it from the wishlist empties the page.
    fireEvent.click(screen.getByRole('button', { name: 'Toggle wishlist' }));
    expect(screen.getByText(/Nothing saved yet/)).toBeTruthy();

    // --- Track order page -------------------------------------------------
    fireEvent.click(screen.getAllByRole('button', { name: 'Track Order' })[0]);
    expect(screen.getByRole('heading', { level: 1, name: 'Track Your Order' })).toBeTruthy();

    const input = screen.getByPlaceholderText('e.g. 9876543210');
    const check = screen.getByRole('link', { name: /Check Status on WhatsApp/i });
    expect(decodeURIComponent(check.getAttribute('href'))).not.toContain('Reference:');

    fireEvent.change(input, { target: { value: '9876543210' } });
    expect(decodeURIComponent(check.getAttribute('href'))).toContain('Reference: 9876543210');

    // --- Back home ----------------------------------------------------------
    fireEvent.click(screen.getByRole('button', { name: /Back to Home/ }));
    expect(screen.getByRole('heading', { level: 1, name: /Elegance, Tailored to You/ })).toBeTruthy();
  });

  it('returns to the home view when a nav link is used from another page', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Track Order' })[0]);
    expect(screen.getByRole('heading', { level: 1, name: 'Track Your Order' })).toBeTruthy();

    fireEvent.click(screen.getByRole('link', { name: 'Collections' }));
    expect(screen.getByRole('heading', { level: 1, name: /Elegance, Tailored to You/ })).toBeTruthy();
  });

  it('opens the footer Return Policy on WhatsApp instead of doing nothing', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Return Policy'));
    expect(window.open).toHaveBeenCalledTimes(1);
    const [url, target, features] = window.open.mock.calls[0];
    expect(url.startsWith(WA_BASE)).toBe(true);
    expect(target).toBe('_blank');
    expect(features).toBe('noopener,noreferrer');
  });
});
