import {groupMessages,temporalMessages} from "./attention.mjs";
import {findingMessages,blockerMessages} from "./operational.mjs";
import {outstanding,planProgress} from "./development.mjs";
import {dateView} from "./date-view.mjs";
import {severities} from "./temporal.mjs";
// Input documents must already be validated. Monitoring messages are normalized upstream.
export function projectPresentation({id,name,document:doc,monitoringMessages=[]},now){const attention=groupMessages([...temporalMessages(id,doc,now),...findingMessages(id,doc),...blockerMessages(id,doc),...monitoringMessages.filter(m=>m.repoId===id)]);const development=outstanding(doc);const highestSeverity=attention.groups.reduce((s,g)=>severities.indexOf(g.severity)>severities.indexOf(s)?g.severity:s,null);return {id,name,lifecycle:doc.project.lifecycle,description:doc.project.description,summary:doc.status?.summary??"",attention,highestSeverity,development:{...development,plans:development.plans.map(p=>({...p,progress:planProgress(doc,p)}))},dates:dateView(doc,now)};}

