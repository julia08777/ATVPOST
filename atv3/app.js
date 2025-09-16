const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());


const USUARIO_ESPERADO = "Julia";
const SENHA_ESPERADA = "123456";

app.post("/login", (req, res) => {
  try {
    const { usuario, senha } = req.body;

    
    if (!usuario || !senha) {
      return res.status(400).json({
        erro: "Por favor, envie os campos 'usuario' e 'senha'.",
      });
    }

   
    if (usuario !== USUARIO_ESPERADO || senha !== SENHA_ESPERADA) {
      return res.status(401).json({
        erro: Usuário '${usuario}' não autorizado. Verifique o nome de usuário ou a senha.,
      });
    }

   
    res.json({
      mensagem: Login realizado com sucesso. Bem-vindo, ${usuario}!,
    });
  } catch (error) {
    console.error("Erro na rota /login:", error);
    res.status(500).json({
      erro: "Erro interno no servidor.",
    });
  }
});

app.listen(PORT, () => {
  console.log(Servidor rodando em http://localhost:${PORT});
});