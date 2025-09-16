const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
  try {
    const { numero1, numero2, numero3 } = req.body;

    
    if (
      numero1 === undefined ||
      numero2 === undefined ||
      numero3 === undefined
    ) {
      return res.status(400).json({
        erro: "Por favor, envie os campos numero1, numero2 e numero3 no corpo da requisição.",
      });
    }

    
    const n1 = Number(numero1);
    const n2 = Number(numero2);
    const n3 = Number(numero3);

    
    if ([n1, n2, n3].some((n) => Number.isNaN(n))) {
      return res.status(400).json({
        erro: "Todos os campos devem conter valores numéricos válidos.",
      });
    }

    const resultado = n1 + n2 + n3;

    res.json({
      resultado,
      mensagem: A soma de ${n1} + ${n2} + ${n3} é ${resultado},
    });
  } catch (error) {
    console.error("Erro na rota /soma:", error);
    res.status(500).json({
      erro: "Ocorreu um erro interno no servidor.",
    });
  }
});

app.listen(PORT, () => {
  console.log(Servidor rodando em http://localhost:${PORT});
});