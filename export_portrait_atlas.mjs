// Reproducible asset slicing. Usage: node export_portrait_atlas.mjs <atlas.png> <fit>
// 3x2 equal tiles; preserve each full native-resolution portrait, no upscale.
import sharp from 'sharp';
import fs from 'node:fs';
const [file,fit]=process.argv.slice(2);
if(!file||!['gild','frost','lava','void','champ','base'].includes(fit))throw new Error('Usage: node export_portrait_atlas.mjs <image> <fit>');
const {width,height}=await sharp(file).metadata();
if(width%3||height%2||width/3!==height/2)throw new Error('Expected a 3 by 2 equal square layout');
const size=width/3;
fs.mkdirSync('art/portraits',{recursive:true});
for(const [i,k] of ['grimm','kage','havoc','volt','bone','aegis'].entries()){
 const out='art/portraits/'+k+(fit==='base'?'':'-'+fit)+'.webp';
 await sharp(file).extract({left:i%3*size,top:Math.floor(i/3)*size,width:size,height:size}).webp({quality:88,effort:5}).toFile(out);
 console.log(out,size,fs.statSync(out).size)
}
