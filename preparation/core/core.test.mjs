import test from "node:test";
import assert from "node:assert/strict";
import {berlinDay,temporalSeverity,refreshDue} from "./temporal.mjs";
import {denominations,groupMessages,temporalMessages} from "./attention.mjs";
import {planProgress,outstanding} from "./development.mjs";
import {applyAttempt,singleFlight} from "./snapshot.mjs";
import {planetAppearance,assignSlots} from "./visual-seed.mjs";
test("Berlin midnight and DST",()=>{assert.equal(berlinDay("2027-03-29")-berlinDay("2027-03-28T00:30:00+01:00"),1);assert.equal(berlinDay("2026-12-31T23:30:00Z"),berlinDay("2027-01-01"));assert.throws(()=>berlinDay("2027-02-30"));});
test("severity boundaries",()=>{for(const [d,s] of [[15,"info"],[14,"watch"],[7,"attention"],[3,"urgent"],[0,"critical"],[-1,"critical"]])assert.equal(temporalSeverity(new Date(Date.UTC(2027,0,10+d,12)),"2027-01-10"),s);});
test("refresh",()=>{assert.equal(refreshDue("2027-01-01T07:59:00+01:00",null),false);assert.equal(refreshDue("2027-01-01T08:00:00+01:00",null),true);assert.equal(refreshDue("2027-01-01T09:00:00+01:00","2027-01-01T08:00:00+01:00"),false);});
test("moon counts and dedup",()=>{assert.deepEqual(denominations(23),[10,10,1,1,1]);const m={repoId:"a",category:"finding",rootId:"x",severity:"watch"};const r=groupMessages([m,{...m,severity:"critical"},{...m,category:"blocker"}]);assert.equal(r.total,2);assert.equal(r.groups[0].severity,"critical");});
test("prepared event and target",()=>{assert.deepEqual(temporalMessages("a",{dates:[{id:"e",type:"event",commitment:"binding",status:"pending",date:"2027-01-01",preparationIds:["p"]},{id:"t",type:"target",commitment:"target",status:"pending",date:"2027-01-01"}],preparations:[{id:"p",status:"completed"}]},"2027-01-01"),[]);});
test("progress",()=>{const doc={developmentPackages:[{id:"a",status:"completed"},{id:"b",status:"cancelled"},{id:"c",status:"planned"}],features:[{id:"f",status:"released"}]};assert.equal(planProgress(doc,{packageIds:["a","b","c"]}).total,2);assert.equal(planProgress(doc,{packageIds:["a","b","c"]}).completed,1);assert.equal(outstanding(doc).features.length,0);});
test("stale cache",()=>{const good=applyAttempt(null,{ok:true,value:42},"a");const bad=applyAttempt(good,{ok:false,error:"offline"},"b");assert.equal(bad.value,42);assert.equal(bad.lastSuccessAt,"a");assert.equal(bad.state,"stale");});
test("single flight",async()=>{let calls=0;const run=singleFlight(async()=>++calls);assert.deepEqual(await Promise.all([run(),run()]),[1,1]);assert.equal(await run(),2);});
test("stable visuals",()=>{assert.deepEqual(planetAppearance("a"),planetAppearance("a"));const old=assignSlots(["b","a"]);const next=assignSlots(["c","b","a"],old);assert.equal(next.a,old.a);assert.equal(next.b,old.b);assert.equal(new Set(Object.values(next)).size,3);});

