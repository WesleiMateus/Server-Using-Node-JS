const fs = require("fs");
const path = require("path");

fs.mkdir(path.join(__dirname, "/test"), (err) => {
  if (err) {
    return console.log(err);
  }

  console.log("Pasta Criada com sucesso!");
});

fs.writeFile(path.join(__dirname, "/test", "test.text"), "Olá mundo", (err) => {
  if (err) {
    return console.log(err);
  }

  console.log("Arquivo Criado com sucesso!");
});
