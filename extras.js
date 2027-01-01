/* Coloque aqui questões novas sem mexer no resto do app.
Formato: disciplina|assunto|nível|enunciado|correta|errada~porquê|errada~porquê|errada~porquê|justificativa|guardar|referência
disciplina: F, B, H ou D. assunto: bra, diu, rim, k, seg... referência: f, bula, tz, dm, sp...
Escreva uma questão por linha, entre as duas crases. Não use a crase dentro do texto. */
const MINHAS = `
`;
MINHAS.split('\n').filter(l=>l.split('|').length===11).forEach(l=>{const [d,t,n,s,ok,a,b,c,j,k,r]=l.split('|');
 const D={F:"Farmacologia",B:"Bioquímica",H:"Hospitalar",D:"Drogaria"};
 if(D[d]&&REF[r])QS.push(N(D[d],t,+n||2,s,ok,[a,b,c].map(x=>x.split('~')),j,k,r))});
