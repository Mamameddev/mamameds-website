import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import ts from 'typescript';

async function sources(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? sources(join(dir, entry.name)) : entry.name.endsWith('.tsx') ? [join(dir, entry.name)] : []))).flat();
}

test('internal page links cannot regress to full-document anchor navigation', async () => {
  const failures: string[] = [];
  for (const path of await sources('src')) {
    const source = ts.createSourceFile(path, await readFile(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const visit = (node: ts.Node) => {
      if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(source) === 'a') {
        const href = node.attributes.properties.find(property => ts.isJsxAttribute(property) && property.name.getText(source) === 'href');
        if (href && ts.isJsxAttribute(href) && href.initializer && ts.isStringLiteral(href.initializer) && /^\/(?!\/)/.test(href.initializer.text)) {
          // Route handlers intentionally use full requests (e.g. exiting draft mode).
          if (!href.initializer.text.startsWith('/api/')) failures.push(`${path}: ${href.initializer.text}`);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  assert.deepEqual(failures, [], 'Use next/link for internal page destinations; keep ordinary anchors for external URLs and native skip links.');
});
