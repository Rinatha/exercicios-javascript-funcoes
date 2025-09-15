// Função para calcular a área de um triângulo
// Recebe a base e a altura como parâmetros
function calcularAreaTriangulo(base, altura) {
  // A fórmula da área do triângulo é (base * altura) / 2
  const area = (base * altura) / 2;
  return area;
}

// Valores de exemplo para base e altura
const baseExemplo = 10;
const alturaExemplo = 5;

// Chamada da função
const areaCalculada = calcularAreaTriangulo(baseExemplo, alturaExemplo);

// Exibindo o resultado
console.log(`A área do triângulo com base ${baseExemplo} e altura ${alturaExemplo} é: ${areaCalculada}`);