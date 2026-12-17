export class AudioJogo {
 constructor(cena){this.cena=cena;this.contexto=null;this.mudo=false;this.volume=.65;this.musica=null;this.indiceNota=0;this.notas=[523,659,784,659,587,698,880,698];}
 iniciar(indiceFase=0){try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(AudioCtx&&!this.contexto)this.contexto=new AudioCtx();if(this.contexto?.state==="suspended"){this.cena.input.once("pointerdown",()=>this.contexto?.resume());this.cena.input.keyboard?.once("keydown",()=>this.contexto?.resume());}const melodias=[[392,494,587,494,440,523,659,523],[330,392,494,392,370,440,554,440],[294,370,440,370,330,392,494,392]];this.notas=melodias[Math.floor(indiceFase/3)]||melodias[0];this.musica=this.cena.time.addEvent({delay:430,loop:true,callback:()=>{if(!this.mudo)this.tocar(this.notas[this.indiceNota++%this.notas.length],.28,"triangle",.012*this.volume);}});}catch{/* áudio opcional */}}
 tocar(frequencia=440,duracao=.09,forma="sine",volume=.035){if(this.mudo||!this.contexto)return;try{if(this.contexto.state==="suspended")this.contexto.resume();const o=this.contexto.createOscillator(),g=this.contexto.createGain();o.type=forma;o.frequency.value=frequencia;g.gain.setValueAtTime(volume,this.contexto.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.contexto.currentTime+duracao);o.connect(g);g.connect(this.contexto.destination);o.start();o.stop(this.contexto.currentTime+duracao);}catch{/* áudio opcional */}}
 coletar(){this.tocar(740,.08,"sine");this.tocar(990,.12,"sine",.025);}
 pular(){this.tocar(300,.12,"triangle");}
 dano(){this.tocar(130,.25,"sawtooth",.045);}
 vitoria(){[523,659,784,1046].forEach((n,i)=>this.cena.time.delayedCall(i*110,()=>this.tocar(n,.22,"triangle",.04)));}
 pausarMusica(pausada){if(this.musica)this.musica.paused=pausada;}
 alternar(){this.mudo=!this.mudo;return this.mudo;}
}
