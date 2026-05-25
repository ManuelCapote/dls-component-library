import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Accordion } from './Accordion'

const items = [
    { title: 'Panel 1', content: 'Content for panel one' },
    { title: 'Panel 2', content: 'Content for panel two' },
    { title: 'Panel 3', content: 'Content for panel three' }   
]

function renderWithUser(ui: React.ReactElement) {
    const user = userEvent.setup()
    return {
        user,
        ...render(ui)
    }
}

describe('Accordion', () => {  
  test('renders accordion with multiple panels', () => {  
    render(<Accordion items={items} />);  
    const buttons = screen.getAllByRole('button');  
    expect(buttons).toHaveLength(3);  
    expect(screen.queryByText('Content for panel one')).toBeNull();  
    expect(screen.queryByText('Content for panel two')).toBeNull();  
    expect(screen.queryByText('Content for panel three')).toBeNull();  
  });  
  
  test('shows content for the clicked panel and hides the rest', async () => {  
    const { user } = renderWithUser(<Accordion items={items} />);  
    const buttons = screen.getAllByRole('button');  
    await user.click(buttons[1]);  
    expect(screen.getByText('Content for panel two')).toBeVisible();  
    expect(screen.queryByText('Content for panel one')).toBeNull();  
    expect(screen.queryByText('Content for panel three')).toBeNull();  
  });  
  
  test('hides content when an expanded panel is clicked again', async () => {  
    const { user } = renderWithUser(<Accordion items={items} />);  
    const buttons = screen.getAllByRole('button');  
    await user.click(buttons[2]);  
    expect(screen.getByText('Content for panel three')).toBeVisible();  
    await user.click(buttons[2]);  
    expect(screen.queryByText('Content for panel three')).toBeNull();  
  });  
  
  test('can expand multiple panels at the same time by default', async () => {  
    const { user } = renderWithUser(<Accordion items={items} />);  
    const buttons = screen.getAllByRole('button');  
    await user.click(buttons[0]);  
    await user.click(buttons[2]);  
    expect(screen.getByText('Content for panel one')).toBeVisible();  
    expect(screen.queryByText('Content for panel two')).toBeNull();  
    expect(screen.getByText('Content for panel three')).toBeVisible();  
  });  
  
  describe('when shouldAllowMultipleExpanded is false', () => {  
    test('only one panel is visible at a time', async () => {  
      const { user } = renderWithUser(<Accordion items={items} shouldAllowMultipleExpanded={false} />);  
      const buttons = screen.getAllByRole('button');  
      await user.click(buttons[0]);  
      expect(screen.getByText('Content for panel one')).toBeVisible();  
      await user.click(buttons[2]);  
      expect(screen.getByText('Content for panel three')).toBeVisible();  
      expect(screen.queryByText('Content for panel one')).toBeNull();  
    });  
  });  
  
  describe('accessibility', () => {  
    test('each button has aria-controls pointing to its content region', () => {  
      render(<Accordion items={items} />);  
      const buttons = screen.getAllByRole('button');  
      buttons.forEach((button) => {  
        const controlsId = button.getAttribute('aria-controls');  
        expect(controlsId).toBeTruthy();  
        expect(document.getElementById(controlsId!)).toBeInTheDocument();  
      });  
    });  
  
    test('content regions have aria-labelledby pointing back to their header', () => {  
      render(<Accordion items={items} />);  
      const regions = screen.getAllByRole('region', { hidden: true });  
      regions.forEach((region) => {  
        const labelledBy = region.getAttribute('aria-labelledby');  
        expect(labelledBy).toBeTruthy();  
        expect(document.getElementById(labelledBy!)).toBeInTheDocument();  
      });  
    });  
  });  
});
