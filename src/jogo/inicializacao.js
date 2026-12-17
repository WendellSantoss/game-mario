import { CONFIGURACAO_JOGO as CFG } from "./configuracao.js";
import { CenaMenu } from "./cenas/CenaMenu.js";
import { CenaJogo } from "./cenas/CenaJogo.js";
import { CenaCreditos } from "./cenas/CenaCreditos.js";

function gerarTextura(cena,chave,desenhar,w,h){const g=cena.make.graphics({x:0,y:0,add:false});desenhar(g);g.generateTexture(chave,w,h);g.destroy();}
function quadroHeroi(cena,chave,passo=0,estado="normal"){
 gerarTextura(cena,chave,g=>{
  const perna=estado==="corrida"?passo%2*5-2:0;
  g.fillStyle(estado==="dano"?0xff6b6b:0x4c9ce8,1);g.fillRoundedRect(5,7,34,35,9);
  g.fillStyle(0xffd2a4,1);g.fillCircle(22,15,11);
  g.fillStyle(0x18314a,1);g.fillCircle(18,14,2);g.fillCircle(27,14,2);
  g.fillStyle(0xffffff,1);g.fillRoundedRect(9,29,26,10,4);
  g.fillStyle(0xffbd69,1);g.fillRoundedRect(7+perna,41,13,8,3);g.fillRoundedRect(24-perna,41,13,8,3);
  if(estado==="dano"){g.lineStyle(3,0xffffff,1);g.lineBetween(2,4,42,48);g.lineBetween(42,4,2,48);}
 },44,52);
}
function carregarAnimacoes(cena){
 const criar=(prefixo,quantidade,estado)=>{const chaves=[];for(let i=0;i<quantidade;i++){const chave=prefixo+"-"+i;quadroHeroi(cena,chave,i,estado);chaves.push({key:chave});}return chaves;};
 const parado=criar("heroi-parado",2,"normal"),corrida=criar("heroi-corrida",4,"corrida"),dano=criar("heroi-dano",1,"dano");
 quadroHeroi(cena,"heroi-salto",0,"normal");quadroHeroi(cena,"heroi-queda",1,"corrida");
 cena.anims.create({key:"heroi-parado",frames:parado,frameRate:2,repeat:-1});
 cena.anims.create({key:"heroi-corrida",frames:corrida,frameRate:12,repeat:-1});
 cena.anims.create({key:"heroi-salto",frames:[{key:"heroi-salto"}],frameRate:1});
 cena.anims.create({key:"heroi-queda",frames:[{key:"heroi-queda"}],frameRate:1});
 cena.anims.create({key:"heroi-dano",frames:dano,frameRate:1});
 const gosma=[];for(let i=0;i<2;i++){const chave="gosma-"+i;gerarTextura(cena,chave,g=>{g.fillStyle(0xe8795d,1);g.fillEllipse(18,18+(i?2:0),34,25-(i?2:0));g.fillStyle(0xffffff,1);g.fillCircle(11,14,5);g.fillCircle(25,14,5);g.fillStyle(0x17243a,1);g.fillCircle(12,15,2);g.fillCircle(24,15,2);},36,36);gosma.push({key:chave});}
 cena.anims.create({key:"inimigo-patrulha",frames:gosma,frameRate:5,repeat:-1});
 const voador=[];for(let i=0;i<2;i++){const chave="voador-"+i;gerarTextura(cena,chave,g=>{g.fillStyle(0x9c75d8,1);g.fillEllipse(20,19,31,22);g.fillStyle(0xe8ddff,1);g.fillEllipse(5,8+(i?5:0),15,10);g.fillEllipse(35,8+(i?5:0),15,10);g.fillStyle(0xffffff,1);g.fillCircle(15,17,4);g.fillCircle(25,17,4);g.fillStyle(0x25203d,1);g.fillCircle(16,17,2);g.fillCircle(24,17,2);},40,32);voador.push({key:chave});}
 cena.anims.create({key:"inimigo-voador",frames:voador,frameRate:7,repeat:-1});
}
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
 callbacks:{postBoot:game=>{game.registry.set("versao","1.1.0");}},
 scene:[{key:"Carregamento",active:true,preload(){},create(){carregarTexturas(this);carregarAnimacoes(this);this.scene.start("CenaMenu");}},CenaMenu,CenaJogo,CenaCreditos]
});
window.addEventListener("contextmenu",evento=>evento.preventDefault());
export default jogo;
