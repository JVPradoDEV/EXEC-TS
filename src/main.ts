function MultiplicacaoDeDoisNumeros(numero1:number, numero2:number){
    let resultado = numero1 * numero2;
    return `O resultado da multiplicação entre ${numero1} e ${numero2} é ${resultado}.`;
}

function dizOlá(nome:string){
    return `Olá ${nome}!`
}

console.log(MultiplicacaoDeDoisNumeros(2,5))
console.log(dizOlá('Cláudio'))

