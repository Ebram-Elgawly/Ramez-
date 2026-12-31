import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Mascot } from './Mascot';

describe('Mascot', () => {
  it('renders an accessible original letter companion', () => {
    const html = renderToStaticMarkup(<Mascot label="Rami" />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Rami"');
    expect(html).toContain('ر');
  });
});
