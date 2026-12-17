const MODELOS_MUNDOS = [
 {
  nome:"Floresta das Brumas",mundo:"Mundo Verdejante",tema:0x183b3b,ceu:0x193b5a,largura:3600,cristais:24,
  plataformas:[[360,430,180],[650,350,150],[940,410,180],[1220,330,170],[1510,420,200],[1800,350,180],[2100,290,170],[2390,390,190],[2690,320,190],[3000,410,180]],
  inimigos:[[520,480,430,620],[1040,480,970,1150],[1640,480,1560,1740],[2220,480,2140,2320],[2860,480,2780,3000]],
  perigos:[850,1450,2510]
 },
 {
  nome:"Cavernas de Cristal",mundo:"Mundo Subterrâneo",tema:0x34315b,ceu:0x171b39,largura:4200,cristais:30,
  plataformas:[[340,420,160],[620,340,150],[900,260,150],[1180,380,190],[1480,310,170],[1780,410,180],[2070,330,170],[2360,250,180],[2670,370,190],[2980,300,180],[3300,410,180],[3600,320,180]],
  inimigos:[[500,480,420,650],[1000,480,920,1120],[1600,480,1500,1740],[2200,480,2100,2340],[2800,480,2700,2940],[3450,480,3360,3650]],
  perigos:[820,1550,2650,3350]
 },
 {
  nome:"Fortaleza Vulcânica",mundo:"Mundo da Forja",tema:0x663b36,ceu:0x391d2d,largura:4800,cristais:36,
  plataformas:[[350,420,170],[650,330,150],[940,250,160],[1240,390,180],[1550,300,170],[1860,220,160],[2160,370,180],[2470,290,170],[2780,210,170],[3090,380,190],[3410,300,180],[3720,220,170],[4050,380,190],[4350,300,170]],
  inimigos:[[500,480,420,660],[1100,480,1000,1230],[1700,480,1600,1840],[2300,480,2200,2450],[2900,480,2800,3050],[3500,480,3400,3650],[4200,480,4100,4400]],
  perigos:[820,1450,2150,3150,3900]
 }
];
const ETAPAS = ["I","II","III"];
export const FASES = MODELOS_MUNDOS.flatMap((modelo,indiceMundo)=>ETAPAS.map((etapa,indiceEtapa)=>{
 const escala=1+indiceEtapa*.13;
 const largura=Math.round(modelo.largura*escala);
 const escalarPontos=lista=>lista.map(([x,y,min,max])=>[Math.round(x*escala),y,Math.round(min*escala),Math.round(max*escala)]);
 return {
  id:indiceMundo*3+indiceEtapa+1,
  nome:modelo.nome+" — Etapa "+ETAPAS[indiceEtapa],
  mundo:modelo.mundo,tema:modelo.tema,ceu:modelo.ceu,largura,spawn:100,
  saida:largura-150,cristais:modelo.cristais+indiceEtapa*3,
  dificuldade:indiceMundo*3+indiceEtapa+1,
  plataformas:modelo.plataformas.map(([x,y,w])=>[Math.round(x*escala),y,Math.round(w*escala)]),
  inimigos:escalarPontos(modelo.inimigos),
  checkpoint:Math.round(largura*.53),chefe:largura-300,
  perigos:modelo.perigos.map(x=>Math.round(x*escala))
 };
}));
export const obterFase = indice => FASES[Math.max(0,Math.min(indice,FASES.length-1))];
