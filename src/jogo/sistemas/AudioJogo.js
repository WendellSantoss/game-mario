export class AudioJogo {
 constructor(cena){this.cena=cena;this.contexto=null;this.mudo=false;}
 iniciar(){try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(AudioCtx&&!this.contexto)this.contexto=new AudioCtx();if(this.contexto?.state==="suspended")this.contexto.resume();}catch{/* áudio opcional */}}
 tocar(frequencia=440,duracao=.09,forma="sine",volume=.035){if(this.mudo||!this.contexto)return;try{const o=this.contexto.createOscillator(),g=this.contexto.createGain();o.type=forma;o.frequency.value=frequencia;g.gain.setValueAtTime(volume,this.contexto.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.contexto.currentTime+duracao);o.connect(g);g.connect(this.contexto.destination);o.start();o.stop(this.contexto.currentTime+duracao);}catch{/* áudio opcional */}}
 coletar(){this.tocar(740,.08,"sine");this.tocar(990,.12,"sine",.025);}
 pular(){this.tocar(300,.12,"triangle");}
 dano(){this.tocar(130,.25,"sawtooth",.045);}
 vitoria(){[523,659,784,1046].forEach((n,i)=>this.cena.time.delayedCall(i*110,()=>this.tocar(n,.22,"triangle",.04)));}
 alternar(){this.mudo=!this.mudo;return this.mudo;}
}
