import {fbm,spherePoint} from "./noise.mjs";
// Provisional material families; map to approved planet classes during integration.
export const palettes={rocky:[[45,39,34],[154,132,108]],desert:[[89,48,29],[204,155,91]],ocean:[[14,36,65],[65,112,81]],ice:[[65,90,110],[210,225,230]],gas:[[93,70,56],[207,181,141]],volcanic:[[29,24,23],[150,57,23]]};
export function generateTexture({width=512,height=256,seed=0,family="rocky"}={}){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<2||height<2||width*height>8388608)throw new RangeError("Invalid texture dimensions");
 const palette=palettes[family];if(!palette)throw new Error("Unknown material family");
 const data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 const [a,b,c]=spherePoint(x/(width-1),y/(height-1));
 const n=fbm(a*4,b*4,c*4,seed),detail=fbm(a*18,b*18,c*18,seed+19,3);
 let t=.8*n+.2*detail;
 if(family==="gas")t=.5+.35*Math.sin(b*35+n*5)+.15*(detail-.5);
 if(family==="ocean")t=n>.53?.75+.2*detail:.1+.2*detail;
 if(family==="ice")t=Math.min(1,t+.25*Math.abs(b));
 t=Math.max(0,Math.min(1,t));const i=(y*width+x)*4;
 for(let k=0;k<3;k++)data[i+k]=Math.round(palette[0][k]+t*(palette[1][k]-palette[0][k]));data[i+3]=255;
 }return {width,height,data,colorSpace:"srgb"};
}
