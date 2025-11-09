# Repo Práctica - Commits Atómicos

Proyecto de práctica para aprender commits atómicos y Conventional Commits.

## Descripción

Este repositorio contiene ejemplos de funcionalidades básicas para demostrar buenas prácticas de Git.

## Instalación
```bash
git clone [url-del-repo]
cd repo-practica
```

## Ejemplos de Uso

### Calculadora Interactiva
```javascript
const readline = require('readline');
const calc = require('./features/calculator');

// La calculadora permite sumar dos números de forma interactiva
// Ejemplo: suma de 5 + 3 retorna 8
```

### Validación de Email
```javascript
const { validateEmail } = require('./utils/validation');

// Ejemplos de uso
console.log(validateEmail('usuario@correo.com')); // true
console.log(validateEmail('')); // false - maneja emails vacíos
console.log(validateEmail('   ')); // false - maneja espacios en blanco
```

## Estructura del Proyecto
```
repo-practica/
├── features/
│   └── calculator.js
├── utils/
│   └── validation.js
└── README.md
```

## Tecnologías

- Node.js
- JavaScript (ES6+)

## Autor

Proyecto desarrollado por Thomas Isaza como parte del curso ADSO - SENA CTMA
