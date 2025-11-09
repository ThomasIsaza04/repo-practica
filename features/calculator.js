const readline = require('readline');

// Función de suma
function sum(a, b) {
  if (isNaN(a) || isNaN(b)) {
    throw new Error('Ambos valores deben ser números');
  }
  return a + b;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Introduce el primer número: ', (num1) => {
  rl.question('Introduce el segundo número: ', (num2) => {
    try {
      const result = sum(parseFloat(num1), parseFloat(num2));
      console.log(`\nResultado: ${num1} + ${num2} = ${result}`);
    } catch (err) {
      console.error(`Error: ${err.message}`);
    } finally {
      rl.close();
    }
  });
});

