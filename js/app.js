let nasc = prompt("Digite seu ano de nascimento: ");
nesc = parseInt (nasc);

let viva = confirm("Você está viva?, clique em ok.");

if (viva){
    alert(`você tem ${2026-nasc} anos.`);
}else{
    alert("Você morreu.");
}