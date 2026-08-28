var nasc = 2008;
let nome = "Dayvid"
const viva = true;

function calcidade(ano=2026){
    let idade = ano - nasc; 
    let menor;
    if(idade >= 18){
        menor = true
       var podebber = false;
    }else{
        menor = false
        var podebber = true;
    }
    alert(`${nome} é menor de idade? ${menor}\nIdade: ${idade}\nPode beber? ${podebber}`);
    return idade;
}

calcidade();
/*
alert(`Fora da Função : Idade ${idade}`);
Errro pois a variável let nao existe fora do escopo dela
*/