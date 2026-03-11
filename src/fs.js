const fs = require('fs');

const fileName = 'example.txt';

//CREATE

fs.writeFileSync(fileName,'Hola, este es un archivo de ejemplo.');
console.log("Archivo creado correctamente");

// READ

const content = fs.readFileSync(fileName,'utf8');
console.log('File content:', content);

// UPDATE

fs.appendFileSync(fileName, '\n Esta es una nueva linea.\n');
console.log('Archivo actualizado correctamente.');

// DELETE

fs.unlinkSync(fileName);
console.log("Archivo eliminado correctamente.");
