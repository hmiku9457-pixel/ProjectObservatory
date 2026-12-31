import test from "node:test";import assert from "node:assert/strict";import {generateTexture,palettes} from "./texture-generator.mjs";import {createDemoSession} from "./demo-auth.mjs";
test("deterministic textures",()=>assert.deepEqual(generateTexture({width:16,height:8,seed:42}).data,generateTexture({width:16,height:8,seed:42}).data));
test("six material families",()=>{for(const family of Object.keys(palettes))assert.equal(generateTexture({width:16,height:8,family}).data.length,512);});
test("longitude seam",()=>{const {data,width,height}=generateTexture({width:32,height:16});for(let y=0;y<height;y++)for(let c=0;c<4;c++)assert.ok(Math.abs(data[y*width*4+c]-data[(y*width+width-1)*4+c])<=1);});
test("demo session is fictional",()=>{const s=createDemoSession();assert.equal(s.session,null);assert.equal(s.signIn().mode,"fictional");s.signOut();assert.equal(s.session,null);});
