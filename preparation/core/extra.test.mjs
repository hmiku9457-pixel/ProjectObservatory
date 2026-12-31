import test from "node:test";import assert from "node:assert/strict";
import {operationalSeverity} from "./operational.mjs";import {navigate,initialNavigation} from "./navigation.mjs";import {orbitPosition,interpolateVector} from "./orbits.mjs";import {normalizePreferences} from "./preferences.mjs";import {createResourcePool} from "./resource-pool.mjs";import {frameSampler} from "./performance.mjs";
test("operational matrix",()=>{assert.equal(operationalSeverity("outage","production"),"critical");assert.equal(operationalSeverity("outage","staging"),"attention");});
test("stale flight ignored",()=>{let s=navigate(initialNavigation,{type:"login"});s=navigate(s,{type:"open",view:"project",target:"a"});const id=s.flight.id;s=navigate(s,{type:"back"});assert.equal(navigate(s,{type:"arrive",id}).view,"universe");});
test("orbit and interpolation",()=>{assert.deepEqual(orbitPosition({radius:2,period:10},0),[2,0,0]);assert.deepEqual(interpolateVector([0,0],[2,4],.5),[1,2]);});
test("preferences",()=>assert.equal(normalizePreferences({quality:"bad"}).quality,"high"));
test("shared resource disposed once",()=>{const p=createResourcePool();let n=0;const a=p.acquire("x",()=>({dispose(){n++;}}));const b=p.acquire("x",()=>null);a.release();assert.equal(n,0);b.release();b.release();assert.equal(n,1);});
test("frame stats",()=>{const s=frameSampler();s.add(20);s.add(20);assert.equal(s.report().fps,50);});

