//gerenciar requisoções, rotas, URls entre outros

import express, {Request, Response} from "express";

const app = express();

//criar a rota get principal
app.get("/",(req: Request, res: Response) => {
    res.send("Bem-vindo Teste!")
})


// iniciar o servidor na porta 8080
app.listen(8080, () =>{
    console.log("servidor iniciado com sucesso na porta 8080: http://localhost:8080")
});
