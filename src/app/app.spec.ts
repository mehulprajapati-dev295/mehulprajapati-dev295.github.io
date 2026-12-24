import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { NAV_SECTIONS, PROJECTS } from './data/portfolio';

describe('App', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('has one h1 with my name', () => {
    const headings = page.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent).toContain('Mehul Prajapati');
  });

  it('has a section for every nav link', () => {
    for (const { id } of NAV_SECTIONS) {
      expect(page.querySelector(`nav a[href="#${id}"]`), `nav link ${id}`).toBeTruthy();
      expect(page.querySelector(`section#${id}`), `section ${id}`).toBeTruthy();
    }
  });

  it('lists the projects behind each hero layer', async () => {
    const layer = [...page.querySelectorAll<HTMLButtonElement>('app-hero-visual button')].find(
      (button) => button.textContent?.includes('NestJS'),
    )!;
    layer.click();
    await new Promise((resolve) => setTimeout(resolve));
    expect(layer.getAttribute('aria-pressed')).toBe('true');
    const links = [...page.querySelectorAll('app-hero-visual .detail a')];
    expect(links.map((link) => link.textContent)).toEqual(['Smart-Stock', 'Sync-Forge']);
    for (const link of links) {
      expect(page.querySelector(link.getAttribute('href')!)).toBeTruthy();
    }
  });

  it('renders every project', () => {
    expect(page.querySelectorAll('#projects article').length).toBe(PROJECTS.length);
  });

  it('never shows a phone number', () => {
    expect(page.querySelector('a[href^="tel:"]')).toBeNull();
    // Check each piece of text by itself, so neighbouring years don't read as one long number.
    const texts = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      expect(texts.currentNode.textContent).not.toMatch(/(\d[\s-]?){10}/);
    }
  });

  it('toggles the theme and remembers the choice', async () => {
    const root = document.documentElement;
    const before = root.dataset['theme'];
    page.querySelector<HTMLButtonElement>('button[aria-label^="Switch to"]')!.click();
    await new Promise((resolve) => setTimeout(resolve));
    expect(root.dataset['theme']).not.toBe(before);
    expect(localStorage.getItem('theme')).toBe(root.dataset['theme']);
  });
});
