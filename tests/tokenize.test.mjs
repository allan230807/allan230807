import test from 'node:test';
import assert from 'node:assert/strict';
import {tokenize} from '../src/tokenize.mjs';

// Reference outputs from Lynx-80M's tokenizer/lynx-bpe.json.
for (const [text,ids] of [
  ['',[]],
  ['Hola, soy Allan.',[1307,15,2177,925,545,17]],
  ['¿Cómo estás?',[357,817,1886,34]],
  ['Estoy entrenando a Lynx en español.',[3976,1530,447,273,394,5174,91,290,1605,17]],
  ['Cuéntame un cuento 😊',[6341,291,3646,6227]],
  ['  ¡Venezuela! ',[224,1310,57,7652,4,224]],
  ['<|user|>sí',[2,86,298]]
]) {
  test(text||'Entrada vacía',()=>assert.deepEqual(tokenize(text).map(t=>t.id),ids));
}
