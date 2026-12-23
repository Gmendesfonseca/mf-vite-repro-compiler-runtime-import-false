// What React Compiler emits for `() => <p>mounted</p>`, written by hand so no compiler is involved.
import { createElement } from 'react';
import { c as _c } from 'react/compiler-runtime';

export default function Remote() {
  const $ = _c(1);
  if ($[0] === Symbol.for('react.memo_cache_sentinel')) $[0] = createElement('p', null, 'mounted');
  return $[0];
}
