import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { NgxTextilePipe } from './ngx-textile.pipe';

@Component({
  standalone: true,
  imports: [NgxTextilePipe],
  template: `<div [innerHTML]="source | textile"></div>`,
})
class HostComponent {
  source = '';
}

describe('NgxTextilePipe', () => {
  // This pipe is a pure, stateless function so no need for BeforeEach
  const pipe = new NgxTextilePipe();

  it('transforms plain text to HTML', () => {
    expect(pipe.transform('a _shorthand syntax_ used to generate valid HTML'))
      .toBe(`<p>a <em>shorthand syntax</em> used to generate valid <span class="caps">HTML</span></p>`);
  });

  it('renders headings, strong text and lists', () => {
    const html = pipe.transform('h1. Title\n\n*bold*\n\n* one\n* two');
    expect(html).toContain('<h1>Title</h1>');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<li>one</li>');
  });

  it('renders links', () => {
    expect(pipe.transform('"a link":https://example.com'))
      .toContain('<a href="https://example.com">a link</a>');
  });

  describe('when bound with [innerHTML]', () => {
    function render(source: string): HTMLElement {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.componentInstance.source = source;
      fixture.detectChanges();
      return fixture.nativeElement.querySelector('div');
    }

    it('renders the generated markup', () => {
      expect(render('*bold*').innerHTML).toContain('<strong>bold</strong>');
    });

    it('strips scripts and event handlers via the Angular sanitizer', () => {
      const el = render('<script>alert(1)</script> <img src="x" onerror="alert(1)">');
      expect(el.querySelector('script')).toBeNull();
      expect(el.innerHTML).not.toContain('onerror');
    });
  });
});
