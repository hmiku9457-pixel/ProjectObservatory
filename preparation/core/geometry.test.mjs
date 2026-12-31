import test from "node:test";import assert from "node:assert/strict";import {ringMesh,prominenceArc,timelineArc} from "./geometry.mjs";import {accessibleProjects} from "./accessibility.mjs";import {generateLoadFixture} from "./load-fixtures.mjs";
test("ring geometry indices",()=>{const r=ringMesh(1,2,16);assert.equal(r.positions.length,102);assert.equal(r.indices.length,96);assert.ok(Math.max(...r.indices)<34);});
test("prominence endpoints on surface",()=>{const p=prominenceArc();assert.ok(Math.abs(Math.hypot(...p[0])-1)<1e-10);assert.ok(Math.abs(Math.hypot(...p.at(-1))-1)<1e-10);assert.ok(Math.hypot(...p[16])>1);});
test("timeline symmetry",()=>{const p=timelineArc(3);assert.equal(p[0].y,p[2].y);assert.equal(p[1].y,0);});
test("single timeline item centered",()=>assert.deepEqual(timelineArc(1),[{x:500,y:0}]));
test("accessible fixture retains all projects and messages",()=>{const f=generateLoadFixture(100);const rows=accessibleProjects(f.projects,f.messages);assert.equal(rows.length,100);assert.equal(rows.reduce((s,r)=>s+r.messageCount,0),f.messages.length);});
