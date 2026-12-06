const {calculate}=require('../core.js'); const assert=require('node:assert/strict'); const test=require('node:test');
test('默认剂量与每壶分配',()=>{const x=calculate({waterL:2,rateMlPerL:2,pouredMl:4,pots:4});assert.equal(x.targetMl,4);assert.equal(x.action,'刚好');assert.equal(x.perWaterL,.5);assert.equal(x.perConcentrateMl,1)});
test('倒多后反解补水',()=>{const x=calculate({waterL:2,rateMlPerL:2,pouredMl:6,pots:3});assert.equal(x.action,'加水稀释');assert.equal(x.correction,1);assert.equal(x.finalWaterL,3);assert.equal(x.concentrationPct,150)});
test('倒少后算还差多少原液',()=>{const x=calculate({waterL:2,rateMlPerL:2,pouredMl:2,pots:2});assert.equal(x.action,'补原液');assert.equal(x.correction,2);assert.equal(x.deltaMl,-2)});
test('分壶守恒',()=>{const x=calculate({waterL:5,rateMlPerL:1.5,pouredMl:7.5,pots:6});assert.ok(Math.abs(x.perWaterL*6-x.finalWaterL)<1e-12);assert.ok(Math.abs(x.perConcentrateMl*6-x.pouredMl)<1e-12)});
test('边界一壶零倒入',()=>{const x=calculate({waterL:.1,rateMlPerL:.5,pouredMl:0,pots:1});assert.equal(x.action,'补原液');assert.equal(x.correction,.05)});
test('非法输入拒绝',()=>assert.throws(()=>calculate({waterL:0,rateMlPerL:2,pouredMl:1,pots:1}))); 
