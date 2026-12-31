import test from "node:test";import assert from "node:assert/strict";import {projectPresentation} from "./presentation.mjs";import {validateProject} from "./validation-pipeline.mjs";
test("empty project has no attention",()=>{const p=projectPresentation({id:"a",name:"Fictional",document:{project:{lifecycle:"idea",description:"Demo"}}},"2026-12-31");assert.equal(p.attention.total,0);assert.equal(p.highestSeverity,null);});
test("monitoring messages isolated by project",()=>{const p=projectPresentation({id:"a",name:"Fictional",document:{project:{lifecycle:"idea",description:"Demo"}},monitoringMessages:[{repoId:"b",category:"operational",rootId:"x",severity:"critical"}]},"2026-12-31");assert.equal(p.attention.total,0);});
test("invalid JSON rejected before structural validation",()=>assert.equal(validateProject("{",()=>{throw Error("unexpected");}).valid,false));
test("structural failure short circuits",()=>assert.equal(validateProject(null,()=>({valid:false,errors:["bad"]})).valid,false));

