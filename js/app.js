var nasc = 2008;
let nome = "Dayvid"
const viva = true;

function calcidade(ano=2026){
    let idade = ano - nasc; 
    alert(`Dentro da Função - Idade ${idade}`);
    return idade;
}

calcidade();
/*
alert(`Fora da Função : Idade ${idade}`);
Errro pois a variável let nao existe fora do escopo dela
*/
alert(`Fora da Função : chamada calcidade ${calcidade(2027)}`);
