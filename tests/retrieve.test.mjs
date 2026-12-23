import test from 'node:test';
import assert from 'node:assert/strict';
import {retrieve} from '../src/retrieve.mjs';

test('Retrieval links to the project matching a query',()=>{
  assert.equal(retrieve('¿Qué proyecto usa PyTorch?',false).name,'Lynx-80M');
  assert.equal(retrieve('Telegram',true).repo,'alerts-bot');
  assert.equal(retrieve('baloncesto NBA',false).repo,'NBA-analytics-proyect');
  assert.equal(retrieve('Catalogo',false).repo,'333-joyas-page');
  assert.equal(retrieve('???',false),undefined);
});
