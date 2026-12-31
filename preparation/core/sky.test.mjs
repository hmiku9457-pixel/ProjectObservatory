import test from "node:test";import assert from "node:assert/strict";import {generateStars} from "./sky.mjs";import {generateCloudMask} from "./clouds.mjs";
test("stars deterministic",()=>assert.deepEqual(generateStars(10,4),generateStars(10,4)));
test("stars on unit sphere",()=>{for(const s of generateStars(100))assert.ok(Math.abs(Math.hypot(...s.position)-1)<1e-10);});
test("cloud mask deterministic",()=>assert.deepEqual(generateCloudMask({width:16,height:8,seed:4}).data,generateCloudMask({width:16,height:8,seed:4}).data));
test("invalid cloud size rejected",()=>assert.throws(()=>generateCloudMask({width:0})));

