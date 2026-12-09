import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

jest.mock('./components/ProjectVisual', () => () => null);

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('shows page navigation and professional profile links on the home page', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /^Prakhar Kumar Singh/ })).toBeInTheDocument();
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  const home = navigation.getByRole('link', { name: 'Home' });
  expect(home).toHaveAttribute('href', '/');
  expect(home).toHaveAttribute('aria-current', 'page');

  const destinations = [
    ['Work', '/projects'],
    ['Experience', '/experience'],
    ['Hackathons', '/hackathons'],
    ['Photos', '/gallery'],
    ['Contact', '/contact'],
  ];
  for (const [label, href] of destinations) {
    expect(navigation.getByRole('link', { name: label })).toHaveAttribute('href', href);
  }
  expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Résumé' })).toHaveAttribute('href', '/resume');

  const profiles = within(screen.getByRole('navigation', { name: 'Professional profiles' }));
  const profileLinks = [
    ['LinkedIn', 'https://www.linkedin.com/in/prakhar-singh1/'],
    ['GitHub', 'https://github.com/prakharsinghpersonal'],
    ['Kaggle', 'https://www.kaggle.com/prakharsinghsjsu'],
    ['Hugging Face', 'https://huggingface.co/prakharsinghAI'],
    ['Devpost', 'https://devpost.com/prakhar-connects'],
  ];
  for (const [label, href] of profileLinks) {
    expect(profiles.getByRole('link', { name: label })).toHaveAttribute('href', href);
  }
});

test('opens the résumé preview and downloads the same PDF from the home page', async () => {
  render(<App />);

  const resume = within(screen.getByRole('main')).getByRole('link', { name: 'View résumé' });
  expect(resume).toHaveAttribute('href', '/resume');
  fireEvent.click(resume);

  const preview = await screen.findByTitle(/r[eé]sum[eé]/i);
  const download = screen.getByRole('link', { name: /download r[eé]sum[eé]/i });
  expect(window.location.pathname).toBe('/resume');
  expect(preview).toHaveAttribute('src', '/resume.pdf');
  expect(download).toHaveAttribute('href', '/resume.pdf');
  expect(download).toHaveAttribute('download');
});

test.each([
  ['Work', '/projects', 'Selected work'],
  ['Experience', '/experience', 'Experience'],
  ['Hackathons', '/hackathons', 'Hackathons'],
  ['Photos', '/gallery', 'In photos'],
  ['Contact', '/contact', 'Let’s connect'],
])('opens %s as a separate page with active navigation', async (label, pathname, heading) => {
  render(<App />);

  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  fireEvent.click(navigation.getByRole('link', { name: label }));

  expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(window.location.pathname).toBe(pathname);
  expect(navigation.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
  expect(navigation.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  expect(screen.queryByRole('heading', { level: 1, name: /^Prakhar Kumar Singh/ })).not.toBeInTheDocument();
});

test('loads the project and gallery pages directly', () => {
  window.history.replaceState(null, '', '/projects');
  const work = render(<App />);

  expect(screen.getByRole('heading', { name: 'ClaraCare' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Afterword' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'LiDAR-ARIES' })).toBeInTheDocument();
  work.unmount();

  window.history.replaceState(null, '', '/gallery');
  render(<App />);

  expect(within(screen.getByRole('main')).getAllByRole('button')).toHaveLength(4);
});

test('redirects a legacy photo link to the gallery page', async () => {
  window.history.replaceState(null, '', '/#gallery');
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'In photos' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/gallery');
  expect(window.location.hash).toBe('');
});
