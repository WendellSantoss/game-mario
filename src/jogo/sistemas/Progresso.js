const CHAVE="reino-cristais-progresso-v1";
const PADRAO={faseDesbloqueada:1,melhorPontuacao:0,cristaisTotais:0,conquistas:[],volume:0.65};
export class Progresso {
 static carregar(){try{return {...PADRAO,...JSON.parse(localStorage.getItem(CHAVE)||"{}")};}catch{return {...PADRAO};}}
 static salvar(dados){try{localStorage.setItem(CHAVE,JSON.stringify(dados));}catch{/* armazenamento indisponível */}}
 static concluirFase(numero,pontos,cristais){const p=this.carregar();p.faseDesbloqueada=Math.max(p.faseDesbloqueada,Math.min(3,numero+1));p.melhorPontuacao=Math.max(p.melhorPontuacao,pontos);p.cristaisTotais+=cristais;this.salvar(p);return p;}
 static desbloquear(conquista){const p=this.carregar();if(!p.conquistas.includes(conquista))p.conquistas.push(conquista);this.salvar(p);return p;}
 static apagar(){this.salvar({...PADRAO});}
}
