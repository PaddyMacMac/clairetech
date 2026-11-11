import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../src/App.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";

const mount = (path = '/') => {
  history.replaceState({}, '', path);
  return render(<RouterProvider><App /></RouterProvider>);
};

describe('Reference redesign', () => {
  it('uses a descriptive, branded homepage browser title', () => {
    mount();
    expect(document.title).toBe('ClaireTech.uk');
  });
  it('keeps internal page titles descriptive and branded', () => {
    mount('/services');
    expect(document.title).toBe('AI, automation, software & website services | ClaireTech.uk');
  });
  it('keeps site navigation in the header and leaves footer contact details only', () => {
    mount();
    const header = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(header.querySelectorAll('a')).toHaveLength(7);
    expect(document.querySelector('.header')).toBeInTheDocument();
    expect(within(screen.getByLabelText('Site footer')).queryByRole('navigation')).not.toBeInTheDocument();
    expect(within(header).queryByRole('link', { name: 'Discuss a project' })).not.toBeInTheDocument();
    expect(document.querySelectorAll('.site-footer .footer-row')).toHaveLength(1);
    expect(document.querySelectorAll('.site-footer a[href="tel:+447514227397"]')).toHaveLength(1);
    expect([...document.querySelector('.site-footer .footer-meta').children].map(item => (
      item.textContent.trim()
    ))).toEqual(['info@clairetech.uk', '07514 227397']);
    expect(document.querySelector('.site-footer .footer-copyright')).toHaveTextContent(
      '© 2026 ClaireTech.uk',
    );
    expect(document.querySelector('.site-footer .footer-tagline')).toHaveTextContent(
      'Practical AI. Software that fits. Websites that work.',
    );
  });
  it('shows the contact phone number as a callable link on the contact page', () => {
    mount('/contact');
    const phoneLinks = [...document.querySelectorAll('a[href="tel:+447514227397"]')];
    expect(phoneLinks).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Call 07514 227397' })).toHaveAttribute(
      'href',
      'tel:+447514227397',
    );
    expect(screen.getByRole('link', { name: 'Email info@clairetech.uk' })).toHaveAttribute(
      'href',
      'mailto:info@clairetech.uk',
    );
    expect(screen.getByRole('heading', { name: 'Tell us what you have in mind.' })).toBeInTheDocument();
    expect(document.querySelector('.enquiry')).toHaveClass('card');
  });
  it.each(['/', '/services', '/packages', '/portfolio', '/about', '/faqs', '/contact', '/privacy', '/solutions', '/missing'])(
    'renders the %s page with reference branding and complete action icons', (path) => {
      mount(path);
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(document.querySelector('.brandmark img').getAttribute('src').split('?')[0]).toBe('/assets/img/brandmark.svg');
      expect(document.querySelector('.brand-wordmark small')).toHaveTextContent('PRACTICAL AI · SOFTWARE · WEBSITES');
      document.querySelectorAll('main .button, main .text-link, .nav-link').forEach(action => {
        expect(action.querySelector('.icon svg')).not.toBeNull();
      });
      document.querySelectorAll('input:not([name="website"]), textarea').forEach(field => expect(field).toHaveClass('form-control'));
      document.querySelectorAll('select').forEach(field => expect(field).toHaveClass('form-select'));
    }
  );
  it('shows packages on their dedicated page', () => {
    mount('/packages');
    expect(screen.getByText('£29')).toBeInTheDocument();
    expect(screen.getByText('£59')).toBeInTheDocument();
    expect(screen.getByText('£750')).toBeInTheDocument();
    expect(screen.getByText('From £2,500')).toBeInTheDocument();
  });
  it('carries a package enquiry into the matching form selection', () => {
    mount('/packages');
    fireEvent.click(screen.getByRole('link', { name: 'Choose the AI Pilot' }));
    expect(location.pathname).toBe('/contact');
    expect(location.hash).toBe('#pilot');
    expect(screen.getByLabelText('We’re interested in')).toHaveValue('AI Pilot (£750)');
  });
  it('opens and closes the reference menu, including Escape', () => {
    mount();
    const menuButton = screen.getByRole('button', { name: /Menu/ });
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(menuButton).toHaveAttribute('type', 'button');
    fireEvent.click(menuButton);
    expect(screen.getByRole('button', { name: /Close/ })).toHaveAttribute('aria-expanded', 'true');
    expect(navigation).toHaveClass('show');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByRole('button', { name: /Menu/ })).toHaveAttribute('aria-expanded', 'false');
    expect(navigation).not.toHaveClass('show');
    fireEvent.click(screen.getByRole('button', { name: /Menu/ }));
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'Services' }));
    expect(screen.getByRole('button', { name: /Menu/ })).toHaveAttribute('aria-expanded', 'false');
  });
  it('reveals the selected FAQ answer with an associated accessible panel', () => {
    mount('/faqs');
    const control = screen.getByRole('button', { name: 'Can you redesign our existing website or keep our domain and email?' });
    const panel = document.getElementById(control.getAttribute('aria-controls'));
    expect(panel).not.toBeVisible();
    fireEvent.click(control);
    expect(control).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toBeVisible();
    expect(panel).toHaveAttribute('aria-labelledby', control.id);
  });
});
