// Explicitly fictional session; not an authentication/security boundary.
export function createDemoSession(){let session=null;return {get session(){return session;},signIn(){session=Object.freeze({id:"demo-observer",displayName:"Demo Observer",mode:"fictional"});return session;},signOut(){session=null;}};}
