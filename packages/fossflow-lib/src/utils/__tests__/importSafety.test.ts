import { sanitizeSvg, sanitizeIconUrl, parseModelFile } from '../importSafety';

describe('importSafety SVG and model sanitization', () => {
  test('strips namespace-prefixed script elements and x:href javascript URLs', () => {
    const hostileSvg = [
      '<svg xmlns="http://www.w3.org/2000/svg"',
      '     xmlns:s="http://www.w3.org/2000/svg"',
      '     xmlns:x="http://www.w3.org/1999/xlink"',
      '     xmlns:h="http://www.w3.org/1999/xhtml"',
      '     onload="alert(1)">',
      '  <s:script>alert("ns-xss")</s:script>',
      '  <h:iframe src="https://evil.example/"></h:iframe>',
      '  <style>@import url(https://evil.example/leak.css);</style>',
      '  <a x:href="javascript:alert(2)"><rect width="10" height="10" style="fill:\\75rl(https://evil.example)"/></a>',
      '</svg>'
    ].join('');

    const cleaned = sanitizeSvg(hostileSvg);
    expect(cleaned).not.toBeNull();
    expect(cleaned).not.toContain('script');
    expect(cleaned).not.toContain('iframe');
    expect(cleaned).not.toContain('<style');
    expect(cleaned).not.toContain('onload');
    expect(cleaned).not.toContain('javascript:');
    expect(cleaned).not.toContain('evil.example');
    expect(cleaned).toContain('<rect');
  });

  test('sanitizes untrusted icon URLs inside imported diagram JSON', () => {
    const evilSvgDataUrl =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script><circle r="5"/></svg>'
      );

    const payload = JSON.stringify({
      title: 'Shared Diagram',
      items: [],
      views: [],
      icons: [
        { id: 'i1', name: 'js', url: 'javascript:alert(1)' },
        { id: 'i2', name: 'http', url: 'http://insecure.example/a.png' },
        { id: 'i3', name: 'proto-rel', url: '//evil.example/a.png' },
        { id: 'i4', name: 'svg', url: evilSvgDataUrl },
        { id: 'i5', name: 'https', url: 'https://isoflow.io/static/server.svg' }
      ]
    });

    const parsed = parseModelFile(payload);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const byId = Object.fromEntries(parsed.value.icons.map((i: any) => [i.id, i.url]));
    expect(byId.i1).toBe('');
    expect(byId.i2).toBe('');
    expect(byId.i3).toBe('');
    expect(decodeURIComponent(byId.i4)).not.toContain('<script');
    expect(decodeURIComponent(byId.i4)).toContain('<circle');
    expect(byId.i5).toBe('https://isoflow.io/static/server.svg');
  });

  test('sanitizeIconUrl allows safe raster data URLs and relative paths', () => {
    expect(sanitizeIconUrl('/assets/icon.png')).toBe('/assets/icon.png');
    expect(sanitizeIconUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(
      'data:image/png;base64,iVBORw0KGgo='
    );
    expect(sanitizeIconUrl('data:text/html,<script>alert(1)</script>')).toBe('');
  });
});
