async function comprarMouse() {

    const resposta =
        await fetch("/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: "Mouse Gamer",
            preco: 9990
        })
    });

    const dados =
        await resposta.json();
    window.location.href =
        dados.url;
}

async function comprarTeclado() {

    const resposta =
        await fetch("/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: "Teclado Mecânico",
            preco: 19990
        })

    });

    const dados =
        await resposta.json();
    window.location.href =
        dados.url;

}