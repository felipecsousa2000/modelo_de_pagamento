require("dotenv").config();

const express = require("express");

const path = require("path");

const stripe =
    require("stripe")(process.env.STRIPE_SECRET);

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );

});

app.post("/checkout", async (req, res) => {

    try {

        console.log(req.body);

        const nome = req.body.nome;

        const preco = req.body.preco;

        const session =
            await stripe.checkout.sessions.create({

            customer_creation: "always",

            payment_method_types: ["card"],

            line_items: [
                {
                    price_data: {

                        currency: "brl",

                        product_data: {
                            name: nome,
                        },

                        unit_amount: preco,
                    },

                    quantity: 1,
                },
            ],

            mode: "payment",

            success_url:
                "http://localhost:3000/sucesso",

            cancel_url:
                "http://localhost:3000/cancelado",
        });

        res.json({
            url: session.url
        });

    } catch (erro) {

        console.log(erro);

        res.status(500).json({
            erro: "Erro ao criar pagamento"
        });

    }

});

app.get("/sucesso", (req, res) => {

    res.send(`
        <h1>
            Pagamento realizado com sucesso!
        </h1>

        <a href="/">
            Voltar
        </a>
    `);

});

app.get("/cancelado", (req, res) => {

    res.send(`
        <h1>
            Pagamento cancelado!
        </h1>

        <a href="/">
            Voltar
        </a>
    `);

});

app.listen(3000, () => {

    console.log("Servidor rodando");

});