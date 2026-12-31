export type Severity = "info"|"watch"|"attention"|"urgent"|"critical";
export type Category = "operational"|"workflow"|"temporal"|"finding"|"blocker";
export interface Message {repoId:string;rootId:string;category:Category;severity:Severity;title:string;dateId?:string}
export interface SourceAttempt<T>{ok:boolean;value?:T;error?:string}
export interface SourcePort<T>{acquire():Promise<SourceAttempt<T>>}
export interface Snapshot<T>{value:T|null;lastAttemptAt:string;lastSuccessAt:string|null;state:"fresh"|"stale"|"unknown";error?:string}
export interface Clock{now():Date}
export interface StoragePort{getItem(key:string):string|null;setItem(key:string,value:string):void}
export type Quality="low"|"medium"|"high"|"ultra";
export interface AnimationEffect{id:string;defaultEnabled?:boolean;motion?:boolean;qualities?:Quality[];start?():void;stop?():void;update?(seconds:number):void;dispose?():void}

