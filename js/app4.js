let nasc= prompt("Digite o ano de nascimento: ");
nasc = parseInt(nasc)

let fds = confirm("se hoje for final de semana, clique em OK");
let idade = 2026 - nasc;

alert(`voce e maior de idade? ${idade >= 18}`);
alert(`hoje é final de semana? ${fds}`);

if (idade >= 18 && fds == true) {
    alert("Você pode dirigir");
}else{
    alert("Você não pode dirigir");
}