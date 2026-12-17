import test from "node:test";
import assert from "node:assert/strict";
import { FASES, obterFase } from "../src/jogo/dados/fases.js";
import { Progresso } from "../src/jogo/sistemas/Progresso.js";

const memoria=new Map();
globalThis.localStorage={
 getItem:(chave)=>memoria.has(chave)?memoria.get(chave):null,
 setItem:(chave,valor)=>memoria.set(chave,String(valor)),
 removeItem:(chave)=>memoria.delete(chave)
};

test("o jogo disponibiliza três fases em mundos distintos",()=>{
 assert.equal(FASES.length,9);
 assert.equal(new Set(FASES.map(f=>f.mundo)).size,3);
});
test("cada mundo possui três etapas consecutivas",()=>{
 for(let i=0;i<3;i++){
  assert.equal(FASES.slice(i*3,i*3+3).length,3);
  assert.equal(new Set(FASES.slice(i*3,i*3+3).map(f=>f.mundo)).size,1);
 }
});
test("cada fase possui dimensões, cristais, checkpoint e guardião",()=>{
 for(const fase of FASES){
  assert.ok(fase.largura>=3000);
  assert.ok(fase.cristais>=20);
  assert.ok(fase.checkpoint>fase.spawn);
  assert.ok(fase.chefe>fase.checkpoint);
  assert.ok(fase.saida>fase.chefe);
  assert.ok(fase.plataformas.length>=8);
  assert.ok(fase.inimigos.length>=5);
  assert.ok(Array.isArray(fase.perigos));
  assert.ok(fase.perigos.length>=3);
  assert.ok(fase.perigos.every(x=>x>fase.spawn&&x<fase.chefe));
 }
});
test("a dificuldade cresce entre os mundos",()=>{
 assert.deepEqual(FASES.map(f=>f.dificuldade),[1,2,3,4,5,6,7,8,9]);
 assert.ok(FASES[0].largura<FASES[1].largura);
 assert.ok(FASES[1].largura<FASES[2].largura);
});
test("obterFase limita índices fora do intervalo",()=>{
 assert.equal(obterFase(-10).id,1);
 assert.equal(obterFase(99).id,9);
});
test("o progresso desbloqueia a fase seguinte",()=>{
 Progresso.apagar();
 const salvo=Progresso.concluirFase(1,12500,24);
 assert.equal(salvo.faseDesbloqueada,2);
 assert.equal(salvo.melhorPontuacao,12500);
 assert.equal(salvo.cristaisTotais,24);
});
test("a melhor pontuação nunca é reduzida",()=>{
 const salvo=Progresso.concluirFase(2,4000,30);
 assert.equal(salvo.melhorPontuacao,12500);
 assert.equal(salvo.faseDesbloqueada,3);
});
test("a última etapa mantém o limite de desbloqueio da campanha",()=>{
 Progresso.apagar();
 const salvo=Progresso.concluirFase(9,50000,42);
 assert.equal(salvo.faseDesbloqueada,9);
});
test("conquistas não são duplicadas",()=>{
 Progresso.desbloquear("primeira-fase");
 Progresso.desbloquear("primeira-fase");
 assert.equal(Progresso.carregar().conquistas.filter(x=>x==="primeira-fase").length,1);
});
