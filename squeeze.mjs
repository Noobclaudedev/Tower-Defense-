import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';import {reorder} from '@gltf-transform/functions';import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';import fs from 'fs';
await MeshoptEncoder.ready;await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const s=fs.readFileSync('assets.js','utf8'),o=JSON.parse(s.slice(s.indexOf('=')+1));let a=0,b=0;
for(const k in o.glb){const buf=Buffer.from(o.glb[k],'base64');const d=await io.readBinary(buf);
 if(!/anim/.test(k))await d.transform(reorder({encoder:MeshoptEncoder,target:'size'}));
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
 const out=await io.writeBinary(d);a+=buf.length;b+=out.length;o.glb[k]=Buffer.from(out).toString('base64');}
console.log('before',a,'after',b);fs.writeFileSync('assets_mo.js','window.PSA='+JSON.stringify(o));console.log(fs.statSync('assets_mo.js').size);
