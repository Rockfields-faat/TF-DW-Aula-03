
let aviao = {
    modelo: "C-152",
    envergadura: 10.20,
    velocidade_cruzeiro: 90,
    flaps: [30, 20, 10, "recolhidos"]
};






console.log('--- Exercício: objetos, arrays e cópias em JavaScript ---\n');


console.log('1) Objeto `aviao` inicial:');
console.log(aviao);
console.log();






console.log('2) A propriedade `flaps` é um array dentro do objeto:');
console.log('flaps:', aviao.flaps);
console.log('primeiro flap:', aviao.flaps[0]);
console.log();



console.log('3) Iterando nas propriedades do objeto com for...in:');
for (const chave in aviao) {
    const valor = aviao[chave];
    const tipo = Array.isArray(valor) ? 'array' : typeof valor;
    console.log(`- ${chave} (${tipo}):`, valor);
}
console.log();



console.log('4) Iterando nos itens do array `flaps` com for...of:');
for (const posicao of aviao.flaps) {
    console.log(`- ${posicao}`);
}
console.log();




console.log('5) Comparação entre referências (shallow vs referência direta):');
const referenciaDireta = aviao;
const copiaComSpread = { ...aviao }; // esse eu n entendi direito
console.log('aviao === referenciaDireta ->', aviao === referenciaDireta, '(mesma referência)');
console.log('aviao === copiaComSpread ->', aviao === copiaComSpread, '(referência diferente)');
console.log();




console.log('Verificando referência do array `flaps`:');
console.log('aviao.flaps === copiaComSpread.flaps ->', aviao.flaps === copiaComSpread.flaps, '(true: array compartilhado)');
console.log();



console.log('6) Exemplo de cópia por referência: alterando a referência direta');
referenciaDireta.modelo = 'C-172';
console.log('- Alterei referenciaDireta.modelo = "C-172"');
console.log('- aviao.modelo agora é ->', aviao.modelo, '(mudou também)');
console.log();

referenciaDireta.modelo = 'C-152';




console.log('7) Exemplo de cópia com spread operator (shallow):');
console.log('- Antes: aviao.flaps ->', aviao.flaps);
copiaComSpread.flaps.push('full flap');
console.log('- Após push em copiaComSpread.flaps:');
console.log('  copiaComSpread.flaps ->', copiaComSpread.flaps);
console.log('  aviao.flaps ->', aviao.flaps, '(também alterado porque o array foi compartilhado)');
console.log();





const copiaProfunda = { ...aviao, flaps: [...aviao.flaps] };
copiaProfunda.flaps.push('total');
console.log('7b) Cópia profunda simples (clonando o array `flaps`):');
console.log('copiaProfunda.flaps ->', copiaProfunda.flaps);
console.log('aviao.flaps ->', aviao.flaps);
console.log();



console.log('8) Transformando o objeto em JSON com JSON.stringify():');
const aviaoJson = JSON.stringify(aviao, null, 2);
console.log(aviaoJson);
console.log();




