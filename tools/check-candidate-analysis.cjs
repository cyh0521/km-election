const assert = require('node:assert/strict');
const fs = require('node:fs');
const {parse, aggregate, distribution} = require('../candidate-analysis.js');
let files=0, candidates=0;
for(const category of ['E','F','G','H','I']) {
 for(const file of fs.readdirSync(`elections/${category}`).filter(f=>f.endsWith('.csv')&&f.includes('2026'))) {
  const data=parse(fs.readFileSync(`elections/${category}/${file}`,'utf8'));files++;
  for(let i=0;i<data.candidates.length;i++) {
   candidates++; const total=aggregate(data.records,i);
   for(const level of ['town','village','station']) {
    const rows=distribution(data,i,level);
    assert.equal(rows.reduce((n,r)=>n+r.votes,0),total.votes,`${file} ${level}`);
    assert.equal(rows.reduce((n,r)=>n+r.valid,0),total.valid);
    assert.ok(rows.every(r=>r.rank>=1&&r.rank<=data.candidates.length));
    if(total.votes>0)assert.ok(Math.abs(rows.reduce((n,r)=>n+r.share,0)-100)<1e-8);
   }
  }
 }
}
const fixture=parse(',date,,,1,2,3\n,,,,甲,乙,丙\n鄉鎮,村里,投開票所編號,投開票所位置,無,無,無,有效票\n鎮,里,0001,"位置,名稱",5,5,0,10\n鎮,里,0002,位置,0,0,0,0');
assert.equal(aggregate(fixture.records,0).rank,1);assert.equal(aggregate(fixture.records,0).tied,true);assert.equal(aggregate(fixture.records,2).rank,3);
assert.equal(distribution(fixture,0,'station')[1].rate,null);assert.equal(distribution(fixture,0,'station')[0].location,'位置,名稱');
fixture.records[0].votes[0]=null;assert.equal(aggregate(fixture.records,0).votes,null);assert.equal(aggregate(fixture.records,1).rank,null);
console.log(`Passed: ${files} elections, ${candidates} candidates, 3 aggregation levels, ties, zero denominators, missing data, quoted CSV.`);
