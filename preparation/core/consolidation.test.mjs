import test from "node:test";import assert from "node:assert/strict";import {validateDates} from "./date-validation.mjs";import {temporalMessages} from "./attention.mjs";import {createCameraFlight} from "./camera-flight.mjs";import {createSceneRegistry} from "./scene-registry.mjs";
test("offset timestamp accepted",()=>assert.deepEqual(validateDates({dates:[{id:"a",date:"2026-12-31T12:00:00+01:00"}]}),[]));
test("binding deadline retained with completed preparation",()=>assert.equal(temporalMessages("r",{dates:[{id:"d",title:"Deadline",type:"deadline",status:"pending",commitment:"binding",date:"2027-01-01",preparationIds:["p"]}],preparations:[{id:"p",status:"completed"}]},"2026-12-31").length,1));
test("camera flight midpoint",()=>{const f=createCameraFlight({position:[0,0,0],target:[0,0,0]});f.start({position:[10,0,0],target:[0,0,0]},0,2000);assert.equal(f.sample(1000).position[0],5);});
test("scene disposal isolates errors",()=>{const s=createSceneRegistry();let n=0;s.register("a",{dispose(){throw Error("a");}});s.register("b",{dispose(){n++;}});assert.equal(s.dispose().length,1);assert.equal(n,1);});

