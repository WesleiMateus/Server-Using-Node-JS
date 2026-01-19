const path = require("path");

//pega o nome do arquivo
console.log(path.basename(__filename));

//mostra o diretorio onde o arquivo está
console.log(path.dirname(__filename));

//pega a extenção do arquivo
console.log(path.extname(__filename));

//objeto path
console.log(path.parse(__filename));

//add alguma coisa a mais no diretorio e tals
console.log(path.join(__dirname, "Curso.jsx"));
