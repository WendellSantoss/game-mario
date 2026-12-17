import { CONFIGURACAO_JOGO as CFG } from "../configuracao.js";

export class CenaPrincipal extends Phaser.Scene {
  constructor(){ super("CenaPrincipal"); }
  create(){
    this.pontuacao=0; this.vidas=3; this.cristais=0; this.finalizado=false;
    this.desenharCenario();
    this.plataformas=this.physics.add.staticGroup();
    this.criarPlataforma(480,520,1100,48);
    this.criarPlataforma(230,405,190,22);
    this.criarPlataforma(500,330,180,22);
    this.criarPlataforma(760,250,190,22);
    this.criarPlataforma(920,390,150,22);
    this.jogador=this.physics.add.sprite(90,440,"jogador").setDepth(5);
    this.jogador.setCollideWorldBounds(true).setBounce(0.05);
    this.jogador.body.setSize(28,42).setOffset(8,6);
    this.physics.add.collider(this.jogador,this.plataformas);
    this.teclas=this.input.keyboard.addKeys("LEFT,RIGHT,A,D,SPACE,UP,W,R");
    this.cristaisGrupo=this.physics.add.staticGroup();
    [[230,365],[280,365],[500,290],[550,290],[760,210],[810,210],[920,350],[870,350],[390,470],[440,470],[650,470],[700,470]].forEach(([x,y])=>this.criarCristal(x,y));
    this.physics.add.overlap(this.jogador,this.cristaisGrupo,this.coletarCristal,null,this);
    this.inimigos=this.physics.add.group();
    this.criarInimigo(390,475,330,455);
    this.criarInimigo(700,475,630,750);
    this.physics.add.collider(this.inimigos,this.plataformas);
    this.physics.add.overlap(this.jogador,this.inimigos,this.colisaoInimigo,null,this);
    this.portal=this.add.rectangle(900,330,34,60,0x70e1c1).setStrokeStyle(3,0xffffff).setDepth(2);
    this.physics.add.existing(this.portal,true);
    this.physics.add.overlap(this.jogador,this.portal,()=>this.vencer(),null,this);
    this.texto=this.add.text(20,18,"", {fontFamily:"monospace",fontSize:"19px",color:"#ffffff",stroke:"#102033",strokeThickness:4}).setScrollFactor(0).setDepth(20);
    this.aviso=this.add.text(CFG.largura/2,90,"", {fontFamily:"sans-serif",fontSize:"26px",fontStyle:"bold",color:"#ffffff",stroke:"#102033",strokeThickness:5,align:"center"}).setOrigin(.5).setDepth(30);
    this.atualizarPainel();
    this.cameras.main.setBounds(0,0,CFG.largura,CFG.altura);
    this.physics.world.setBounds(0,0,CFG.largura,CFG.altura);
    this.events.once("shutdown",()=>this.input.keyboard.removeAllListeners());
  }
  desenharCenario(){
    const g=this.add.graphics();
    g.fillGradientStyle(0x142d49,0x142d49,0x376b83,0x24445f,1);g.fillRect(0,0,CFG.largura,CFG.altura);
    for(let i=0;i<18;i++){const x=(i*137)%CFG.largura,y=45+(i*71)%260;g.fillStyle(0xffffff,0.22);g.fillCircle(x,y,2+(i%3));}
    g.fillStyle(0x183b43,1);g.fillEllipse(180,520,390,210);g.fillEllipse(650,520,520,250);g.fillStyle(0x245c55,1);g.fillEllipse(430,535,430,180);
    g.fillStyle(0x70e1c1,.18);g.fillCircle(820,105,58);
  }
  criarPlataforma(x,y,w,h){
    const bloco=this.add.rectangle(x,y,w,h,0x315b50).setStrokeStyle(3,0x75c9a4);
    this.physics.add.existing(bloco,true);this.plataformas.add(bloco);
    const detalhe=this.add.rectangle(x,y-h/2+5,w,7,0x9ce5ad).setDepth(1);
    return bloco;
  }
  criarCristal(x,y){
    const c=this.add.image(x,y,"cristal").setScale(.8);
    this.cristaisGrupo.add(c);
  }
  criarInimigo(x,y,min,max){
    const e=this.add.rectangle(x,y,30,28,0xe8795d).setStrokeStyle(2,0xffc2a6);
    this.physics.add.existing(e);e.body.setCollideWorldBounds(true);e.body.setBounce(1,0);e.body.setVelocityX(75);
    e.limiteMin=min;e.limiteMax=max;this.inimigos.add(e);
  }
  coletarCristal(_j,c){
    c.destroy();this.cristais++;this.pontuacao+=10;this.atualizarPainel();
    if(this.cristais===CFG.totalCristais)this.mostrarAviso("Todos os cristais encontrados! Vá ao portal.");
  }
  colisaoInimigo(j,e){
    if(!e.active||this.finalizado)return;
    if(j.body.velocity.y>80&&j.y<e.y-8){e.destroy();j.setVelocityY(-300);this.pontuacao+=25;}
    else{this.vidas--;this.atualizarPainel();if(this.vidas<=0)this.encerrar("Fim de jogo — pressione R para tentar novamente");else{j.setPosition(90,440);j.setVelocity(0,0);this.mostrarAviso("Cuidado! Você perdeu uma vida.");}}
  }
  atualizarPainel(){this.texto.setText("CRISTAIS: "+this.cristais+"/"+CFG.totalCristais+"   PONTOS: "+this.pontuacao+"   VIDAS: "+this.vidas);}
  mostrarAviso(msg){this.aviso.setText(msg);this.time.delayedCall(2200,()=>{if(!this.finalizado)this.aviso.setText("");});}
  vencer(){if(this.finalizado)return;if(this.cristais<CFG.totalCristais){this.mostrarAviso("Colete todos os cristais antes de sair!");return;}this.encerrar("FASE CONCLUÍDA!  Pontuação: "+this.pontuacao+"  — pressione R");}
  encerrar(msg){this.finalizado=true;this.physics.pause();this.aviso.setText(msg);}
  update(){
    if(Phaser.Input.Keyboard.JustDown(this.teclas.R)){this.scene.restart();return;}
    if(this.finalizado)return;
    const esq=this.teclas.LEFT.isDown||this.teclas.A.isDown,dir=this.teclas.RIGHT.isDown||this.teclas.D.isDown;
    if(esq){this.jogador.setVelocityX(-CFG.velocidadeJogador);this.jogador.setFlipX(true);}
    else if(dir){this.jogador.setVelocityX(CFG.velocidadeJogador);this.jogador.setFlipX(false);}
    else this.jogador.setVelocityX(0);
    if((Phaser.Input.Keyboard.JustDown(this.teclas.SPACE)||Phaser.Input.Keyboard.JustDown(this.teclas.UP)||Phaser.Input.Keyboard.JustDown(this.teclas.W))&&this.jogador.body.blocked.down)this.jogador.setVelocityY(-CFG.forcaPulo);
    this.inimigos.children.iterate(e=>{if(!e)return;if(e.x<e.limiteMin)e.body.setVelocityX(Math.abs(e.body.velocity.x));if(e.x>e.limiteMax)e.body.setVelocityX(-Math.abs(e.body.velocity.x));});
    if(this.jogador.y>CFG.altura+50){this.vidas--;this.atualizarPainel();if(this.vidas<=0)this.encerrar("Fim de jogo — pressione R");else this.jogador.setPosition(90,440);}
  }
}
