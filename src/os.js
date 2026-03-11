const os = require('os');

function showSystemInfo(){
    console.log(`Sistema operativo: ${os.type}`);
    console.log(`Plataforma: ${os.platform}`);
    console.log(`Arquitectura: ${os.arch}`);
    console.log(`Versión OS: ${os.release}`);
    const cpus = os.cpus();
    console.log(`CORES: ${cpus.length}`)
    cpus.forEach((cpu,index) =>{
        console.log(` Core ${index + 1}: ${cpu.model} @ ${cpu.speed / 1000} GHz`);
    });
    const freeMem = os.freemem();
    console.log(`Free Memory: ${freeMem / 1024}`);
    console.log(`Hostname: ${os.hostname()}`);
}
showSystemInfo();