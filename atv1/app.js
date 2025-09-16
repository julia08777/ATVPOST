
const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());


app.post("/mensagem", (req, res) => {
  try {
    const { nome, idade, timeFavorito } = req.body;

   
    if (!nome || !idade || !timeFavorito) {
      return res.status(400).json({
        erro: "Por favor, envie nome, idade e timeFavorito no corpo da requisição",
      });
    }

    const mensagem = Olá, ${nome}! Você tem ${idade} anos e torce para o ${timeFavorito}!;

    res.json({ mensagem });
  } catch (error) {
    console.error("Erro na rota /mensagem:", error);
    res.status(500).json({
      erro: "Ocorreu um erro no servidor. Tente novamente mais tarde.",
    });
  }
});


app.listen(PORT, () => {
  console.log( Servidor rodando em http://localhost:${PORT});
});




