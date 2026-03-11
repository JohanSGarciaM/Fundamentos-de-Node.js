console.log('Hora Actual:', new Date().toLocaleTimeString());

const timeOut = setTimeout(() => {
    console.log('Este mensaje aparece despues de 2 segundos');
    console.log('Hora Actual:', new Date().toLocaleTimeString());
}, 2000);

setImmediate(() => {
    console.log('Este mensaje aparece en la próxima iteración del bucle');
    console.log('Hora Actual:', new Date().toLocaleTimeString());
});

const intervalID = setInterval(() => {
    console.log('Este mensaje aparece cada 3 segundos');
    
},3000);

setTimeout(() => {
    console.log('Cancelar el intervalo después de 10 segundos');
    clearInterval(intervalID);
}, 10000);

const timeOutID = setTimeout(() => {
    console.log('Este mensaje nunca aparecerá');
}, 10000);

clearTimeout(timeOutID);

console.log('Hora Final:', new Date().toLocaleTimeString());