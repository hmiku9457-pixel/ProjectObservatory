export const initialNavigation={view:"login",target:null,flight:null,serial:0};
export function navigate(state,event){
 const settle=(view,target=null)=>({...state,view,target,flight:null,serial:state.serial+1});
 switch(event.type){
 case "login":return state.view==="login"?settle("universe"):state;
 case "logout":return settle("login");
 case "back":return state.view==="login"?state:settle("universe");
 case "open":{if(state.view==="login"||!["project","dates"].includes(event.view)||event.view==="project"&&!event.target)return state;
 const target=event.view==="project"?event.target:null;
 if(event.immediate)return settle(event.view,target);
 return {...state,serial:state.serial+1,flight:{id:state.serial+1,view:event.view,target}};}
 case "arrive":return state.flight?.id===event.id?settle(state.flight.view,state.flight.target):state;
 case "refresh":return state;
 default:return state;
 }
}

