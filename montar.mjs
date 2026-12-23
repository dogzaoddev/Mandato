// Junta e encolhe o código. Uso: npm i esbuild && node montar.mjs
// Edite os arquivos de jogo/, vida/ e estilo/ e a lista em dev.html. index.html e os "pronto" são gerados.
import {readFileSync as ler,writeFileSync as por} from 'fs'
import {createRequire} from 'module'
const esbuild=createRequire((process.env.ESBUILD||process.cwd())+'/x.js')('esbuild')
let html=ler('dev.html','utf8')
const v=html.match(/\?v=(\d+)/)[1]
const js=[...html.matchAll(/<script src="([^"?]+)\?v=\d+"><\/script>\n?/g)],css=[...html.matchAll(/<link rel="stylesheet" href="([^"?]+)\?v=\d+">/g)]
// Os nomes globais ficam: os botões do jogo chamam as funções pelo nome.
const codigo=js.map(m=>ler(m[1],'utf8')).join('\n;\n')
por('jogo/pronto.js',(await esbuild.transform(codigo,{minify:true,charset:'utf8',target:'es2022',legalComments:'none'})).code)
por('estilo/pronto.css',(await esbuild.transform(css.map(m=>ler(m[1],'utf8')).join('\n'),{minify:true,loader:'css',charset:'utf8',target:['chrome111','safari16.4']})).code)
js.forEach((m,i)=>html=html.replace(m[0],i?'':'<script src="jogo/pronto.js?v='+v+'"></script>\n'))
css.forEach((m,i)=>html=html.replace(m[0],i?'':'<link rel="preload" as="script" href="jogo/pronto.js?v='+v+'"><link rel="stylesheet" href="estilo/pronto.css?v='+v+'">'))
por('index.html',html)
console.log('versão',v,js.length,'arquivos de código',css.length,'de estilo')
