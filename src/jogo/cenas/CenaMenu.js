import { FASES } from "../dados/fases.js";
import { Progresso } from "../sistemas/Progresso.js";
export class CenaMenu extends Phaser.Scene {
 constructor(){super("CenaMenu");}
 create(){
  const g=this.add.graphics();g.fillGradientStyle(0x10263e,0x10263e,0x255d61,0x10243b,1);g.fillRect(0,0,960,540);
  for(let i=0;i<65;i++){g.fillStyle(0xffffff,.16);g.fillCircle((i*137)%960,(i*71)%540,1+(i%3));}
  this.add.ellipse(480,510,800,190,0x163f3e,.9);
  this.add.text(480,100,"REINO DOS CRISTAIS",{fontFamily:"sans-serif",fontSize:"48px",fontStyle:"bold",color:"#ffffff",stroke:"#12283b",strokeThickness:7}).setOrigin(.5);
  this.add.text(480,155,"UMA AVENTURA ÉPICA DE PLATAFORMA",{fontSize:"15px",letterSpacing:5,color:"#8cebd0"}).setOrigin(.5);
  this.add.text(480,215,"Explore mundos, encontre cristais e enfrente os guardiões.",{fontSize:"18px",color:"#d3e6ef"}).setOrigin(.5);
  const p=Progresso.carregar();
  const jogar=this.botao(480,270,"INICIAR AVENTURA",()=>this.scene.start("CenaJogo",{fase:0}));
  this.botao(480,325,"SELECIONAR FASE",()=>this.selecionarFase());
  this.botao(480,380,"CONQUISTAS",()=>this.mostrarConquistas());
  this.botao(480,435,"CONTROLES E CRÉDITOS",()=>this.scene.start("CenaCreditos"));
  this.add.text(480,505,"MAIOR PONTUAÇÃO: "+p.melhorPontuacao+"     CRISTAIS: "+p.cristaisTotais,{fontFamily:"monospace",fontSize:"14px",color:"#b9d6e8"}).setOrigin(.5);
  jogar.setScale(1.05);
 }
 mostrarConquistas(){const p=Progresso.carregar();const itens=[["primeiro-cristal","Primeiro cristal"],...FASES.map(f=>["guardiao-"+f.id,"Guardião "+f.id]),...FASES.map(f=>["fase-concluida-"+f.id,"Etapa "+f.id+" concluída"])];const fundo=this.add.rectangle(480,270,960,540,0x071321,.96).setDepth(10);const titulo=this.add.text(480,65,"GALERIA DE CONQUISTAS",{fontSize:"31px",fontStyle:"bold",color:"#ffffff"}).setOrigin(.5).setDepth(11);const resumo=this.add.text(480,105,p.conquistas.length+" conquista(s) registrada(s)",{fontSize:"15px",color:"#8cebd0"}).setOrigin(.5).setDepth(11);const textos=itens.map(([id,nome],i)=>{const coluna=i%3,linha=Math.floor(i/3),liberada=p.conquistas.includes(id);return this.add.text(210+coluna*270,150+linha*48,(liberada?"CONCLUÍDA — ":"BLOQUEADA — ")+nome,{fontSize:"13px",fontStyle:"bold",color:liberada?"#8cebd0":"#8496a8",backgroundColor:liberada?"#173e3b":"#1a2938",padding:{x:9,y:8},fixedWidth:245,align:"center"}).setOrigin(.5).setDepth(11);});const voltar=this.add.text(480,490,"VOLTAR",{fontSize:"18px",fontStyle:"bold",color:"#ffffff",backgroundColor:"#17665e",padding:12}).setOrigin(.5).setDepth(11).setInteractive({useHandCursor:true}).on("pointerdown",()=>this.scene.restart());return [fundo,titulo,resumo,...textos,voltar];}
 botao(x,y,label,acao){const b=this.add.text(x,y,label,{fontFamily:"sans-serif",fontSize:"21px",fontStyle:"bold",color:"#eafff8",backgroundColor:"#17665e",padding:{x:26,y:12}}).setOrigin(.5).setInteractive({useHandCursor:true});b.on("pointerover",()=>b.setStyle({backgroundColor:"#238879"}));b.on("pointerout",()=>b.setStyle({backgroundColor:"#17665e"}));b.on("pointerdown",acao);return b;}
 selecionarFase(){const p=Progresso.carregar();const elementos=[];elementos.push(this.add.rectangle(480,270,960,540,0x071321,.96).setDepth(5));elementos.push(this.add.text(480,75,"SELECIONE UMA ETAPA",{fontSize:"30px",fontStyle:"bold",color:"#ffffff"}).setOrigin(.5).setDepth(6));FASES.forEach((f,i)=>{const liberada=i+1<=p.faseDesbloqueada;const coluna=i%3,linha=Math.floor(i/3);const x=210+coluna*270,y=175+linha*105;const rotulo=(liberada?"ETAPA ":"BLOQUEADA — ")+(i+1)+"\n"+f.nome;const b=this.add.text(x,y,rotulo,{fontSize:"15px",fontStyle:"bold",color:liberada?"#8cebd0":"#8392a4",backgroundColor:liberada?"#183b4c":"#202b38",padding:{x:12,y:10},align:"center",fixedWidth:240,fixedHeight:72,wordWrap:{width:220}}).setOrigin(.5).setDepth(6);if(liberada)b.setInteractive({useHandCursor:true}).on("pointerdown",()=>this.scene.start("CenaJogo",{fase:i}));elementos.push(b);});const voltar=this.add.text(480,490,"VOLTAR",{fontSize:"18px",color:"#ffffff",backgroundColor:"#35485a",padding:12}).setOrigin(.5).setDepth(6).setInteractive({useHandCursor:true}).on("pointerdown",()=>this.scene.restart());elementos.push(voltar);}
}
