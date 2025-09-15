// Função para calcular o fatorial de um número inteiro
// Recebe o número como parâmetro
function calcularFatorial(numero) {
  // O fatorial de 0 e 1 é 1
  if (numero === 0 || numero === 1) {
    return 1;
  }

  // Se o número for negativo, o fatorial não é definido
  if (numero < 0) {
    return "Número inválido. O fatorial não é definido para números negativos.";
  }

  let resultado = 1;
  // Loop para multiplicar todos os números de 1 até o número fornecido
  for (let i = 2; i <= numero; i++) {
    resultado *= i;
  }

  return resultado;
}

// Valor de exemplo para o cálculo
const numeroExemplo = 5;

// Chamada da função
const fatorialCalculado = calcularFatorial(numeroExemplo);

// Exibindo o resultado
console.log(`O fatorial de ${numeroExemplo} é: ${fatorialCalculado}`);