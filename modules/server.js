const express = require("express");
const UserModel = require("../src/models/user.model");

const app = express();
app.use(express.json());

const port = 8080;

app.use((req, res, next) => {});

// pega geral que ta la no db
app.get("/users", async (req, res) => {
  try {
    const users = await UserModel.find({});

    res.status(200).json(users);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// pega o cara pelo id dele
app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const user = await UserModel.findById(id);
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado!" });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Atualiza o cara
app.patch("/users/:id", async (req, res) => {
  try {
    const { id } = req.params.id;

    const user = await UserModel.findOneAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// cria o cara no db
app.post("/createUser", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);

    res.status(201).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// apaga o cara na bala kkkk
app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const user = await UserModel.findByIdAndDelete(id);

    res.status(200).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => console.log(`Servidor rodando na porta port${port}`));
