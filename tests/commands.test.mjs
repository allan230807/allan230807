import assert from 'node:assert/strict';
import test from 'node:test';
import {commandKey, simulatedReply} from '../src/commands.mjs';

test('English and Spanish game commands start the same game',()=>{
  for(const typed of ['jugar','JUEGO','game','play',' TOKEN   DROP ']){
    assert.equal(commandKey(typed),'game');
  }
});
test('Common terminal commands with arguments get a simulated reply',()=>{
  for(const typed of ['sudo reboot','ssh example','git status','/bin/mkdir test','CMD.EXE','rm test','npm install','ps aux','vim docs']){
    const key=commandKey(typed);
    assert.match(simulatedReply(key,false),/^Buen intento\./);
    assert.match(simulatedReply(key,true),/^Nice try\./);
  }
  assert.notEqual(simulatedReply('git push',true),simulatedReply('ping localhost',true));
});
test('Unlisted or compound commands stay on the joke path',()=>{
  for(const typed of ['othercommand','constructor','__proto__','game && ls','ls | sort','<img>']){
    const key=commandKey(typed);
    assert.equal(typeof key,'string');
    assert.notEqual(key,'game');
    assert.match(simulatedReply(key,false),/^Buen intento\./);
  }
});
