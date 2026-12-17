import { CONFIGURACAO_JOGO as CFG } from "./configuracao.js";
import { CenaPrincipal } from "./cenas/CenaPrincipal.js";

const gerarTexturas = (cena) => {
  const p=cena.add.graphics();
  p.fillStyle(0x4c9ce8,1);p.fillRoundedRect(0,0,44,50,9);p.fillStyle(0xffffff,1);p.fillCircle(13,15,5);p.fillCircle(30,15,5);p.fillStyle(0x14243a,1);p.fillCircle(14,15,2);p.fillCircle(31,15,2);p.fillStyle(0xffc078,1);p.fillRect(12,36,20,5);p.generateTexture("jogador",44,50);p.clear();
  p.fillStyle(0x70e1c1,1);p.fillPoints([{x:15,y:0},{x:30,y:18},{x:15,y:36},{x:0,y:18}],true);p.lineStyle(3,0xffffff,.9);p.strokePoints([{x:15,y:0},{x:30,y:18},{x:15,y:36},{x:0,y:18}],true);p.generateTexture("cristal",30,36);p.destroy();
};
class CenaInicial extends Phaser.Scene {
  constructor(){super("CenaInicial");}
  create(){gerarTexturas(this);this.scene.start("CenaPrincipal");}
}
const configuracao={
  type:Phaser.AUTO,parent:"jogo",width:CFG.largura,height:CFG.altura,
  backgroundColor:"#142d49",pixelArt:false,antialias:true,
  physics:{default:"arcade",arcade:{gravity:{y:CFG.gravidade},debug:false}},
  scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
  scene:[CenaInicial,CenaPrincipal]
};
new Phaser.Game(configuracao);
