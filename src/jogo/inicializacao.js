import { CONFIGURACAO_JOGO as CFG } from "./configuracao.js";
import { CenaMenu } from "./cenas/CenaMenu.js";
import { CenaJogo } from "./cenas/CenaJogo.js";
import { CenaCreditos } from "./cenas/CenaCreditos.js";

function gerarTextura(cena,chave,desenhar,w,h){const g=cena.make.graphics({x:0,y:0,add:false});desenhar(g);g.generateTexture(chave,w,h);g.destroy();}
function carregarTexturas(cena){
 gerarTextura(cena,"heroi",g=>{g.fillStyle(0x4c9ce8,1);g.fillRoundedRect(3,2,38,46,9);g.fillStyle(0xffd2a4,1);g.fillCircle(22,15,11);g.fillStyle(0x18314a,1);g.fillCircle(18,14,2);g.fillCircle(27,14,2);g.fillStyle(0xffffff,1);g.fillRoundedRect(8,30,28,12,4);g.fillStyle(0xffbd69,1);g.fillRect(7,43,13,6);g.fillRect(25,43,13,6);},44,50);
 gerarTextura(cena,"cristal",g=>{g.fillStyle(0x70e1c1,1);g.fillPoints([{x:15,y:0},{x:29,y:13},{x:25,y:32},{x:15,y:39},{x:5,y:32},{x:1,y:13}],true);g.lineStyle(2,0xe7fff8,1);g.strokePoints([{x:15,y:0},{x:29,y:13},{x:25,y:32},{x:15,y:39},{x:5,y:32},{x:1,y:13}],true);g.lineStyle(2,0xffffff,.55);g.lineBetween(15,3,15,35);},30,40);
 gerarTextura(cena,"inimigo",g=>{g.fillStyle(0xe8795d,1);g.fillRoundedRect(1,4,34,27,12);g.fillStyle(0xffffff,1);g.fillCircle(11,14,5);g.fillCircle(25,14,5);g.fillStyle(0x17243a,1);g.fillCircle(12,15,2);g.fillCircle(24,15,2);g.fillStyle(0x6f3545,1);g.fillRect(11,25,14,3);},36,34);
 gerarTextura(cena,"inimigo-voador",g=>{g.fillStyle(0x9c75d8,1);g.fillEllipse(20,19,31,22);g.fillStyle(0xe8ddff,1);g.fillEllipse(5,10,15,10);g.fillEllipse(35,10,15,10);g.fillStyle(0xffffff,1);g.fillCircle(15,17,4);g.fillCircle(25,17,4);g.fillStyle(0x25203d,1);g.fillCircle(16,17,2);g.fillCircle(24,17,2);},40,32);
 gerarTextura(cena,"poder",g=>{g.fillStyle(0xffd166,1);g.fillCircle(18,18,16);g.lineStyle(3,0xffffff,1);g.strokeCircle(18,18,14);g.fillStyle(0x25364a,1);g.fillPoints([{x:18,y:5},{x:22,y:15},{x:31,y:18},{x:22,y:21},{x:18,y:31},{x:14,y:21},{x:5,y:18},{x:14,y:15}],true);},36,36);
 gerarTextura(cena,"bola-fogo",g=>{g.fillStyle(0xff713d,1);g.fillCircle(12,12,11);g.fillStyle(0xffe18b,1);g.fillCircle(12,12,6);g.fillStyle(0xffffff,.8);g.fillCircle(10,9,2);},24,24);
}
const jogo=new Phaser.Game({
 type:Phaser.AUTO,parent:"jogo",width:CFG.largura,height:CFG.altura,
 backgroundColor:"#10263e",pixelArt:false,antialias:true,
 physics:{default:"arcade",arcade:{gravity:{y:CFG.gravidade},debug:false}},
 scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
 callbacks:{postBoot:game=>{game.registry.set("versao","1.0.0");}},
 scene:[{key:"Carregamento",active:true,preload(){},create(){carregarTexturas(this);this.scene.start("CenaMenu");}},CenaMenu,CenaJogo,CenaCreditos]
});
window.addEventListener("contextmenu",evento=>evento.preventDefault());
export default jogo;
