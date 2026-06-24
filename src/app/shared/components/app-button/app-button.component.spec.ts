import { render, screen, fireEvent } from '@testing-library/angular';
import { AppButtonComponent } from './app-button.component';

describe('AppButtonComponent', () => {
  it('renders button with projected content', async () => {
    await render(`<app-button>Click me</app-button>`, {
      imports: [AppButtonComponent],
    });

    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('is disabled when disabled input is true', async () => {
    await render(`<app-button [disabled]="true">Save</app-button>`, {
      imports: [AppButtonComponent],
    });

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is disabled when loading input is true', async () => {
    await render(`<app-button [loading]="true">Save</app-button>`, {
      imports: [AppButtonComponent],
    });

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('emits clicked event on click', async () => {
    const clickHandler = jest.fn();

    await render(`<app-button (clicked)="onClick($event)">Go</app-button>`, {
      imports: [AppButtonComponent],
      componentProperties: { onClick: clickHandler },
    });

    fireEvent.click(screen.getByRole('button'));
    expect(clickHandler).toHaveBeenCalledTimes(1);
  });

  it('does not emit clicked when disabled', async () => {
    const clickHandler = jest.fn();

    await render(`<app-button [disabled]="true" (clicked)="onClick($event)">Go</app-button>`, {
      imports: [AppButtonComponent],
      componentProperties: { onClick: clickHandler },
    });

    fireEvent.click(screen.getByRole('button'));
    expect(clickHandler).not.toHaveBeenCalled();
  });

  it('applies the correct variant class', async () => {
    await render(`<app-button variant="danger">Delete</app-button>`, {
      imports: [AppButtonComponent],
    });

    expect(screen.getByRole('button').className).toContain('app-btn--danger');
  });
});
