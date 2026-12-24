// node build.mjs  -> dist/
import fs from 'fs';import {PurgeCSS} from 'purgecss';import {minify} from 'csso';import {build} from 'esbuild';
const V=48;fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
const PSA=fs.readFileSync('assets.js','utf8').replace(/^window.PSA=/,'').trim().replace(/;$/,'');JSON.parse(PSA);
// music ships as plain mp3 files and the code and data sit inside the page, so sharing can review every file
const HLEN=JSON.parse(fs.readFileSync('assets_music/hype.json','utf8')),HL=[0,1,2,3,4].map(i=>HLEN[i]);for(let i=0;i<5;i++)for(let s=0;s<3;s++)fs.copyFileSync(`assets_music/hype-${i}-${s}.mp3`,`dist/hype-${i}-${s}.mp3`);const LEN=[];for(let i=0;i<8;i++){const m=JSON.parse(fs.readFileSync(`assets_music/${i}.json`,'utf8'));LEN.push(m.len);fs.writeFileSync(`dist/music-${i}.mp3`,Buffer.from(m.mp3,'base64'))}
const js=['game.js','looks.js','meta.js'].map(f=>({raw:fs.readFileSync(f,'utf8'),extension:'js'})),page=fs.readFileSync('page.html','utf8'),raw=fs.readFileSync('style.css','utf8');
// art and font are embedded so the page works offline; command.css (v32) and menu.css (v33) are not purged because JS builds their markup
const b64=f=>fs.readFileSync(f).toString('base64');
const art=fs.readdirSync('art').filter(f=>f.endsWith('.webp')).map(f=>`.ar-${f.slice(0,-5)}{background-image:url(data:image/webp;base64,${b64('art/'+f)})}`).join('');
// v39: HD portraits and chest art ship as separate, versioned files in dist/hd (loaded when first shown, cached for a year).
// BUNDLE=1 embeds them in the page instead, for a single self-contained offline file.
import crypto from 'crypto';
const BUNDLE=!!process.env.BUNDLE;const OFFLINE_AUDIO=BUNDLE?Object.fromEntries(fs.readdirSync('dist').filter(f=>f.endsWith('.mp3')).map(f=>[f,'data:audio/mpeg;base64,'+fs.readFileSync('dist/'+f).toString('base64')])):{};fs.rmSync('dist/hd',{recursive:true,force:true});if(!BUNDLE)fs.mkdirSync('dist/hd',{recursive:true});
const hdRef=(dir,f)=>{const buf=fs.readFileSync(dir+'/'+f);if(BUNDLE)return'data:image/webp;base64,'+buf.toString('base64');const h=crypto.createHash('sha1').update(buf).digest('hex').slice(0,10),n=`hd/${f.slice(0,-5)}.${h}.webp`;fs.writeFileSync('dist/'+n,buf);return n};
const portraits=Object.fromEntries(fs.readdirSync('art/portraits').filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),hdRef('art/portraits',f)]));
const chestArt=Object.fromEntries(fs.readdirSync('art/chests').filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),hdRef('art/chests',f)]));
const font=`@font-face{font-family:'Lilita One';font-display:swap;src:url(data:font/woff2;base64,${b64('art/LilitaOne.woff2')}) format('woff2')}`;
const extra=font+minify(fs.readFileSync('command.css','utf8')+fs.readFileSync('menu.css','utf8')+fs.readFileSync('visual-refresh.css','utf8')).css+'.ar{display:inline-block;background:center/contain no-repeat}'+art;
const [{css}]=await new PurgeCSS().purge({content:[{raw:page,extension:'html'},...js],css:[{raw}],safelist:{standard:[/^data-/,/^m[0-3]$/,/^v[01]$/,'body','html']}}),min=minify(css).css;
await build({entryPoints:['game.js'],bundle:true,minify:!process.env.DBG,format:'iife',target:'es2021',define:{MUSIC_LEN:JSON.stringify(LEN),HYPE_LEN:JSON.stringify(HL),HD_ART:JSON.stringify(portraits),HD_CHESTS:JSON.stringify(chestArt),BUNDLED_AUDIO:JSON.stringify(OFFLINE_AUDIO)},write:false,logLevel:'error'}).then(r=>{const code=r.outputFiles[0].text.replace(/data:image\/avif;base64,[A-Za-z0-9+\/=]+/g,'').replace(/<\/script/gi,'<\\/script');fs.writeFileSync('dist/index.html',page.replace('<!--css-->',()=>'<style>'+min+'</style><style>'+extra+'</style>').replace(`<script src="game-v${V}.js" defer></script>`,()=>'<script type="application/json" id="psa">'+PSA.replace(/</g,'\\u003c')+'</script><script>'+fs.readFileSync('cloud-save.js','utf8')+'</script><script>__tdSave.boot(()=>{'+code+'});</script>'))});
console.log('css',raw.length,'->',min.length,'| page',fs.statSync('dist/index.html').size);
