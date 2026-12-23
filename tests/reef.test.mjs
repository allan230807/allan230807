import test from 'node:test';
import assert from 'node:assert/strict';
import {reef,fishCount} from '../src/reef.mjs';

test('rapid taps send only one meal to each hungry fish, even after rotation',()=>{
  const r=reef();
  for(let i=0;i<12;i++)r.feed(-.1,134,96);
  assert.equal(r.fish.filter(f=>f.meal).length,fishCount);
  for(let i=0;i<140;i++)r.advance(.035,330,125);
  assert.equal(r.score,fishCount);
  assert.ok(r.fish.every(f=>f.full&&!f.meal));
  r.feed(.2,330,125);
  assert.equal(r.score,5);
  assert.equal(reef().score,0);
});
test('reduced motion can finish a round with meals already in flight',()=>{
  const r=reef();
  r.feed(.4,190,96);
  r.settle();
  assert.equal(r.score,1);
  for(let i=0;i<7;i++)r.feed(1,190,96,true);
  assert.equal(r.score,5);
});
