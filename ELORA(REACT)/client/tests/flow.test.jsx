import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, afterEach, expect, test, vi } from 'vitest';
import App from '../src/App.jsx';

beforeEach(() => { window.scrollTo = vi.fn(); });
afterEach(cleanup);

const setup = () => ({ user: userEvent.setup(), ...render(<App />) });
const badge = () => document.querySelector('.cart-badge')?.textContent;
const nav = () => within(document.querySelector('nav.elora-nav'));
const names = () => [...document.querySelectorAll('.product-name')].map((n) => n.textContent);

test('home -> add to bag -> badge + toast', async () => {
  const { user } = setup();
  expect(document.querySelectorAll('.product-card').length).toBe(4);
  expect(badge()).toBeUndefined();
  await user.click(screen.getAllByText('Add to Bag')[0]);
  expect(badge()).toBe('1');
  expect(screen.getByRole('status').textContent).toMatch(/Radiance Vitamin C Serum added/);
});

test('shop: filters, sort, pagination, pills, clear', async () => {
  const { user } = setup();
  await user.click(nav().getByText('Shop'));
  expect(screen.getByText(/Showing/).textContent).toBe('Showing 12 products');
  expect(document.querySelectorAll('.product-card').length).toBe(6);
  await user.click(screen.getByLabelText('Next page'));
  expect(document.querySelector('.page-item-elora.active').textContent).toBe('2');

  await user.click(screen.getByLabelText(/^Serums/));              // category filter -> 4 serums, back to page 1
  expect(screen.getByText(/Showing/).textContent).toBe('Showing 4 products');
  expect(document.querySelector('.page-title').textContent).toBe('Serums');
  await user.selectOptions(screen.getByLabelText('Sort by:'), 'price-asc');
  expect(names()).toEqual(['Niacinamide Clarity Serum', 'Hyaluronic Plumping Serum', 'Radiance Vitamin C Serum', 'Retinol Night Serum']);
  await user.click(screen.getByLabelText(/\$40 – \$70/));          // 58, 62, 68
  expect(names().length).toBe(3);
  expect(document.querySelectorAll('.filter-pill').length).toBe(2);
  await user.click(screen.getByLabelText('Hydration'));            // only Hyaluronic is hydration
  expect(names()).toEqual(['Hyaluronic Plumping Serum']);
  await user.click(screen.getByText('Clear All'));
  expect(screen.getByText(/Showing/).textContent).toBe('Showing 12 products');
  // impossible combo -> empty state
  await user.click(screen.getByLabelText(/Over \$100/)); await user.click(screen.getByLabelText(/^Serums/));
  expect(screen.getByText('No products match your filters')).toBeTruthy();
});

test('footer category link presets filter', async () => {
  const { user } = setup();
  await user.click(within(document.querySelector('footer')).getByText('Cleansers'));
  expect(names().sort()).toEqual(['Gentle Foaming Cleanser', 'Velvet Cleansing Balm']);
});

test('detail -> qty/size -> cart -> coupon -> totals', async () => {
  const { user } = setup();
  await user.click(screen.getAllByText('Radiance Vitamin C Serum')[0]);
  expect(document.querySelector('.product-title-detail').textContent).toBe('Radiance Vitamin C Serum');
  expect(document.querySelector('.price-badge').textContent).toBe('Save 17%');
  await user.click(screen.getByLabelText('Increase')); await user.click(screen.getByLabelText('Increase'));
  expect(document.querySelector('.qty-selector .qty-input').value).toBe('3');
  await user.click(screen.getByText('30 ml'));
  await user.click(screen.getByText('Add to Bag', { selector: '.btn-add-detail' }));
  expect(badge()).toBe('3');
  await user.click(document.querySelector('a[title="Cart"]'));
  expect(screen.getByText('Size: 30 ml')).toBeTruthy();
  expect(document.querySelector('.total-amount').textContent).toBe('$218.28'); // 204 + 7% tax, free shipping
  await user.click(screen.getByLabelText('Decrease'));
  expect(document.querySelector('.cart-subtotal').textContent).toBe('$136.00');
  await user.type(screen.getByPlaceholderText('Enter coupon code'), 'bogus'); await user.click(screen.getByText('Apply'));
  expect(screen.getByText('Invalid promo code.')).toBeTruthy();
  await user.type(screen.getByPlaceholderText('Enter coupon code'), 'elora10'); await user.click(screen.getByText('Apply'));
  expect(document.querySelector('.form-alert.success').textContent).toMatch(/10% off/);
  expect(document.querySelector('.discount-row').textContent).toMatch(/−\$13\.60/);
  expect(document.querySelector('.total-amount').textContent).toBe('$130.97'); // 136-13.60=122.40 + tax 8.57
  await user.click(screen.getByLabelText('Remove item'));
  expect(screen.getByText('Your bag is empty')).toBeTruthy();
});

test('shipping threshold: $36 item pays $6 standard shipping', async () => {
  const { user } = setup();
  await user.click(nav().getByText('Shop'));
  await user.click(screen.getByLabelText(/Under \$40/));
  await user.click(screen.getAllByText('Add to Bag')[1]);          // Gentle Foaming Cleanser? check below
  await user.click(document.querySelector('a[title="Cart"]'));
  const rows = [...document.querySelectorAll('.summary-row')].map((r) => r.textContent);
  expect(rows.some((r) => r.startsWith('Shipping') && r.includes('$6.00'))).toBe(true);
  expect(document.querySelector('.shipping-msg').textContent).toMatch(/away from free shipping/);
});

test('checkout validation + place order + success page + cart cleared', async () => {
  const { user } = setup();
  await user.click(screen.getAllByText('Add to Bag')[0]);
  await user.click(document.querySelector('a[title="Cart"]'));
  await user.click(screen.getByText(/Proceed to Checkout/));
  await user.click(screen.getByText('Place Order'));
  expect(screen.getByText('Please fix the highlighted fields below.')).toBeTruthy();
  expect(document.querySelectorAll('.field-error').length).toBeGreaterThan(5);

  await user.click(screen.getByLabelText(/Cash on Delivery/));      // card errors disappear when card not used
  await user.type(screen.getByLabelText('Email Address'), 'sana@example.com');
  await user.type(screen.getByLabelText('Phone Number'), '+92 300 1234567');
  await user.type(screen.getByLabelText('First Name'), 'Sana'); await user.type(screen.getByLabelText('Last Name'), 'Iram');
  await user.type(screen.getByLabelText('Address'), 'House 12'); await user.type(screen.getByLabelText('City'), 'Islamabad');
  await user.type(screen.getByLabelText('Postal Code'), '44000');
  await user.selectOptions(screen.getByLabelText('Province'), 'Punjab');
  await user.click(screen.getByLabelText(/Express Delivery/));
  expect(document.querySelector('.total-amount').textContent).toBe('$87.76'); // 68 + 15 express + 4.76 tax
  await user.click(screen.getByText('Place Order'));
  expect(screen.getByText('Thank you for your order!')).toBeTruthy();
  expect(document.querySelector('.order-success strong').textContent).toMatch(/^ELR-\d{8}$/);
  expect(document.body.textContent).toMatch(/Cash on Delivery/);
  expect(badge()).toBeUndefined();                                  // cart emptied
});

test('signup validation, login, sign out', async () => {
  const { user } = setup();
  await user.click(document.querySelector('a[title="Account"]'));
  await user.click(screen.getByText('Create an account'));
  await user.type(screen.getByLabelText('Password', { selector: '#password' }), 'short');
  await user.click(screen.getByRole('button', { name: 'Create Account' }));
  expect(screen.getByText('Please enter your full name.')).toBeTruthy();
  expect(screen.getByText('Password must be at least 8 characters.')).toBeTruthy();
  expect(screen.getByText('You must accept the Terms and Privacy Policy.')).toBeTruthy();

  await user.type(screen.getByLabelText('Full Name'), 'Sana Iram');
  await user.type(screen.getByLabelText('Email Address'), 'Sana@Example.com');
  await user.clear(screen.getByLabelText('Password', { selector: '#password' }));
  await user.type(screen.getByLabelText('Password', { selector: '#password' }), 'password123');
  await user.type(screen.getByLabelText('Confirm Password'), 'different1');
  await user.click(screen.getByLabelText(/I agree/));
  await user.click(screen.getByRole('button', { name: 'Create Account' }));
  expect(screen.getByText('Passwords do not match.')).toBeTruthy();
  await user.clear(screen.getByLabelText('Confirm Password')); await user.type(screen.getByLabelText('Confirm Password'), 'password123');
  await user.click(screen.getByRole('button', { name: 'Create Account' }));
  expect(screen.getByText('Hi, Sana')).toBeTruthy();                // logged in, back on home

  await user.click(document.querySelector('a[title="Sign out"]'));
  expect(screen.queryByText('Hi, Sana')).toBeNull();
  await user.click(document.querySelector('a[title="Account"]'));
  await user.type(screen.getByLabelText('Email Address'), 'nobody@x.com'); await user.type(screen.getByLabelText('Password'), 'x');
  await user.click(screen.getByText('Sign In'));
  expect(screen.getByText(/No account found/)).toBeTruthy();
  await user.clear(screen.getByLabelText('Email Address')); await user.type(screen.getByLabelText('Email Address'), 'sana@example.com');
  await user.clear(screen.getByLabelText('Password')); await user.type(screen.getByLabelText('Password'), 'wrongpass');
  await user.click(screen.getByText('Sign In'));
  expect(screen.getByText('Incorrect password.')).toBeTruthy();
  await user.clear(screen.getByLabelText('Password')); await user.type(screen.getByLabelText('Password'), 'password123');
  await user.click(screen.getByText('Sign In'));
  expect(screen.getByText('Hi, Sana')).toBeTruthy();
});

test('reviews: add a review updates average + count', async () => {
  const { user } = setup();
  await user.click(screen.getAllByText('Hydra Silk Moisturizer')[0]);
  expect(document.querySelector('.score-details p').textContent).toBe('Based on 1 review');
  await user.click(screen.getByText('Write a Review'));
  await user.click(screen.getByText('Submit Review'));
  expect(screen.getByText('Please enter your name.')).toBeTruthy();
  await user.type(screen.getByPlaceholderText('Your name'), 'Zara');
  await user.click(screen.getByLabelText('3 stars'));
  await user.type(screen.getByPlaceholderText('What did you think of this product?'), 'Nice and light on the skin.');
  await user.click(screen.getByText('Submit Review'));
  expect(document.querySelector('.score-details p').textContent).toBe('Based on 2 reviews');
  expect(document.querySelector('.score-number').textContent).toBe('4.0');   // (5+3)/2
  expect(screen.getByText('Zara')).toBeTruthy();
});

test('mobile menu toggle state', async () => {
  const { user } = setup();
  const menu = document.querySelector('.navbar-collapse');
  expect(menu.classList.contains('show')).toBe(false);
  await user.click(screen.getByLabelText('Toggle menu'));
  expect(menu.classList.contains('show')).toBe(true);
});

test('newsletter validation', async () => {
  const { user } = setup();
  await user.type(screen.getByPlaceholderText('Your email address'), 'bad');
  await user.click(screen.getByText('Subscribe'));
  expect(screen.getByText('Please enter a valid email address.')).toBeTruthy();
  await user.clear(screen.getByPlaceholderText('Your email address')); await user.type(screen.getByPlaceholderText('Your email address'), 'a@b.co');
  await user.click(screen.getByText('Subscribe'));
  expect(screen.getByText('Thank you for subscribing to ELORA!')).toBeTruthy();
});
