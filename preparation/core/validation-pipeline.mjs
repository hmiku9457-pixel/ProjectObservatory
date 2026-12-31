import {validateReferences} from "./references.mjs";
import {validateDates} from "./date-validation.mjs";
// Structural validator is injected; must implement Draft 2020-12 and format assertions.
export function validateProject(raw,validateStructure){let doc;try{doc=typeof raw==="string"?JSON.parse(raw):raw;}catch{return {valid:false,errors:["Invalid JSON"],warnings:[]};}const structural=validateStructure(doc);if(!structural.valid)return {valid:false,errors:structural.errors??["Invalid structure"],warnings:[]};const refs=validateReferences(doc);const errors=[...refs.errors,...validateDates(doc)];return {valid:errors.length===0,errors,warnings:refs.warnings,document:errors.length?null:doc};}

