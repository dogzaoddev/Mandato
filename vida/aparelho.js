// Todo aplicativo abre dentro do celular. As telas do governo (mapa, leis, gabinete, relações) seguem em tela cheia.
const APP61={5:12,6:12,7:12,8:1,9:14,10:5,11:6,12:11,13:11,14:11,15:9,16:4,17:12,18:13,19:10,20:8,21:4,22:13,23:12,24:4,25:9,26:4,27:2,29:7,30:12,31:12,32:3,33:7,34:12}
const APPS31=[12,4,13,8,13,1,11],APPS27=[2,2,2,11,9,4,12,11,13,12]
let base61=[2,0]
function abrirNoCelular(){
 if(document.body.classList.contains('opening')&&!s.vida)return
 if(tab<4){base61=[tab,filter];return}
 if(device52||APP61[tab]==null)return
 start52(tab===32&&apps51[filter]?filter:tab===34?APPS80[filter]:tab===31?APPS31[filter]??12:tab===27?APPS27[filter]??2:APP61[tab])
 device52.origin=[...base61,0]
}
