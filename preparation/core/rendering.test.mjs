import test from "node:test";
import assert from "node:assert/strict";
import {overlap,placeHud} from "./hud-layout.mjs";
import {createQualityManager} from "./quality.mjs";
test("HUD rectangles do not overlap",()=>{const r=placeHud([{id:"a",w:100,h:50,anchor:{x:200,y:200}},{id:"b",w:100,h:50,anchor:{x:200,y:200}}],{x:0,y:0,w:500,h:400});assert.equal(r.placed.length,2);assert.equal(overlap(...r.placed),0);});
test("HUD fallback for impossible viewport",()=>{assert.equal(placeHud([{id:"a",w:200,h:100,anchor:{x:0,y:0}}],{x:0,y:0,w:100,h:100}).requiresFallback,true);});
test("quality drops only after sustained slowdown",()=>{const q=createQualityManager();assert.equal(q.sample(30,4),"high");assert.equal(q.sample(30,1),"medium");assert.equal(q.state.preferred,"high");});
test("quality recovers without overriding preference",()=>{const q=createQualityManager();q.sample(30,5);assert.equal(q.sample(45,30),"high");assert.equal(q.sample(60,30),"high");});
test("hidden tab does not degrade quality",()=>{const q=createQualityManager();assert.equal(q.sample(1,60,{visible:false}),"high");});
