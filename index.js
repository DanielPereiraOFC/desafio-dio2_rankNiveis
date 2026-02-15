let saldoRank = contagem(100, 5)
let rank = "Ferro"

function contagem(triunfos, derrotas){
    let somatorio = triunfos - derrotas
    return somatorio
} 

switch (true) {
    case saldoRank < 10:
        rank = "Ferro";
        break;

    case saldoRank >= 11 && saldoRank <= 20:
        rank = "Bronze";
        break;

        case saldoRank >= 21 && saldoRank <= 50:
        rank = "Prata";
        break;

        case saldoRank >= 51 && saldoRank <= 80:
        rank = "Ouro";
        break;

        case saldoRank >= 81 && saldoRank <= 90:
        rank = "Diamante";
        break;

        case saldoRank >= 91 && saldoRank <= 100:
        rank = "Lendário";
        break;

        case saldoRank >= 101:
        rank = "Imortal";
        break;
        }

console.log("O herói tem o saldo de " + saldoRank + " triunfos, e está no ranking " + rank);