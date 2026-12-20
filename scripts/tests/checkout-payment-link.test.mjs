import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const compiled = ts.transpileModule(read('src/utils/checkoutParams.ts'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { removeTransactionFromUrl } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const paddle = read('src/utils/paddle.ts');

const TXN = 'txn_01abcdefghijklmnopqrstuvwx';
const OTHER = 'txn_01zyxwvutsrqponmlkjihgfedc';

function page(pathname, search = '', hash = '') {
  const location = { pathname, search, hash };
  const replaced = [];
  const history = {
    state: { kept: true },
    replaceState: (state, _title, url) => {
      replaced.push({ state, url });
      const parsed = new URL(url, 'https://zushapp.com');
      location.search = parsed.search;
      location.hash = parsed.hash;
    },
  };
  return { location, history, replaced };
}

test('closing the app checkout takes its payment link out of the URL', () => {
  const tab = page('/', `?_ptxn=${TXN}`);
  assert.equal(removeTransactionFromUrl(TXN, tab.location, tab.history), true);
  assert.deepEqual(tab.replaced, [{ state: { kept: true }, url: '/' }]);
});

test('other parameters, the path and the hash stay', () => {
  const first = page('/zh-cn/', `?_ptxn=${TXN}&utm_source=app`, '#pricing');
  removeTransactionFromUrl(TXN, first.location, first.history);
  assert.equal(first.replaced[0].url, '/zh-cn/?utm_source=app#pricing');

  const last = page('/', `?utm_source=app&_ptxn=${TXN}`);
  removeTransactionFromUrl(TXN, last.location, last.history);
  assert.equal(last.replaced[0].url, '/?utm_source=app');

  const middle = page('/', `?a=1&_ptxn=${TXN}&b=2`);
  removeTransactionFromUrl(TXN, middle.location, middle.history);
  assert.equal(middle.replaced[0].url, '/?a=1&b=2');
});

test('a payment link in the hash leaves too', () => {
  const only = page('/', '', `#_ptxn=${TXN}`);
  removeTransactionFromUrl(TXN, only.location, only.history);
  assert.equal(only.replaced[0].url, '/');

  const after = page('/', '', `#pricing&_ptxn=${TXN}`);
  removeTransactionFromUrl(TXN, after.location, after.history);
  assert.equal(after.replaced[0].url, '/#pricing');
});

test('a link to another transaction, or none, is left alone', () => {
  for (const tab of [page('/', `?_ptxn=${OTHER}`), page('/', '?checkout=one-time', '#pricing'), page('/')]) {
    assert.equal(removeTransactionFromUrl(TXN, tab.location, tab.history), false);
    assert.deepEqual(tab.replaced, []);
  }
  const prefix = page('/', `?_ptxn=${TXN}x`);
  assert.equal(removeTransactionFromUrl(TXN, prefix.location, prefix.history), false);
});

test('a value that is not a transaction ID never edits the URL', () => {
  const tab = page('/', '?_ptxn=.*');
  assert.equal(removeTransactionFromUrl('.*', tab.location, tab.history), false);
  assert.deepEqual(tab.replaced, []);
});

test('the checkout event handler forgets the payment link when checkout closes', () => {
  assert.match(
    paddle,
    /if \(event\.name === "checkout\.closed"\) \{\s*forgetClosedPaymentLink\(event\.data\?\.transaction_id \?\? activeCheckoutTransactionId\);/,
  );
  assert.match(paddle, /removeTransactionFromUrl\(transactionId\)\) \{\s*clearCheckoutSessionHandoff\(\);/);
});
