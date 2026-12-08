import test from 'node:test';
import assert from 'node:assert/strict';
import { blankState, normalize, totals } from '../js/store.js';

test('blank state has an achievable default goal', () => assert.equal(blankState().goalMinutes, 300));
test('normalization drops malformed sessions', () => assert.equal(normalize({ sessions: [{ id:'x', subject:'Read', minutes:30, day:'Monday', done:false }, { subject:'bad' }] }).sessions.length, 1));
test('totals distinguish planned and completed minutes', () => assert.deepEqual(totals({ sessions:[{ id:'a', subject:'A', minutes:40, day:'Monday', done:true }, { id:'b', subject:'B', minutes:20, day:'Tuesday', done:false }] }), { planned:60, completed:40 }));
test('normalization repairs invalid goals', () => assert.equal(normalize({ goalMinutes:-2, sessions:[] }).goalMinutes, 300));
