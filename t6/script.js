
const pimenta = document.getElementById("pimenta");

pimenta.addEventListener("input", function() {
    document.getElementById("valor-pimenta").textContent = pimenta.value;
});

function pegarRadio(nome) {
    const opcoes = document.querySelectorAll('input[name="' + nome + '"]');

    for (let opcao of opcoes) {
        if (opcao.checked) {
            return opcao;
        }
    }

    return null;
}

function pegarAdicionais() {
    const adicionais = document.querySelectorAll('input[name="adicional"]:checked');

    let nomes = [];
    let preco = 0;

    adicionais.forEach(function(item) {
        nomes.push(item.value);
        preco += Number(item.dataset.preco);
    });

    return { nomes, preco };
}

function atualizarTotal() {
    const pedidos = document.querySelectorAll(".card-pedido");
    let total = 0;

    pedidos.forEach(function(pedido) {
        total += Number(pedido.dataset.subtotal);
    });

    document.getElementById("total-geral").textContent =
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("contador").textContent =
        pedidos.length + " pedido(s) registrado(s)";
}

document.getElementById("form-pedido").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome");
    const telefone = document.getElementById("telefone");
    const lanche = document.getElementById("lanche");
    const quantidade = document.getElementById("quantidade");
    const horario = document.getElementById("horario");
    const observacoes = document.getElementById("observacoes");
    const mensagens = document.getElementById("mensagens");

    mensagens.textContent = "";
    mensagens.classList.remove("mensagem-erro");

    const tamanho = pegarRadio("tamanho");
    const entrega = pegarRadio("entrega");

    if (nome.value.trim() === "" ||
        lanche.value === "" ||
        tamanho === null ||
        entrega === null ||
        horario.value === "") {

        mensagens.textContent = "Preencha todos os campos obrigatórios.";
        mensagens.classList.add("mensagem-erro");
        return;
    }

    let qtd = Number(quantidade.value);

    if (!Number.isInteger(qtd) || qtd < 1 || qtd > 10) {
        mensagens.textContent = "Quantidade inválida (1 a 10).";
        mensagens.classList.add("mensagem-erro");
        return;
    }

    const opcao = lanche.options[lanche.selectedIndex];

    let precoLanche = Number(opcao.dataset.preco);
    let precoTamanho = Number(tamanho.dataset.preco);

    const adicionais = pegarAdicionais();

    let subtotal = (precoLanche + precoTamanho + adicionais.preco) * qtd;

    const cartao = document.createElement("div");
    cartao.classList.add("card-pedido");
    cartao.dataset.subtotal = subtotal;

    const titulo = document.createElement("h3");
    titulo.textContent = nome.value + " — " + lanche.value +
        " (" + tamanho.value + ")";

    cartao.appendChild(titulo);

    const informacoes = document.createElement("p");
    informacoes.textContent = "Qtd: " + qtd + " | " +
        entrega.value + " às " + horario.value;

    cartao.appendChild(informacoes);

    const nivel = document.createElement("p");
    nivel.textContent = "Pimenta: " + pimenta.value + "/5";

    cartao.appendChild(nivel);

    if (adicionais.nomes.length > 0) {
        const lista = document.createElement("ul");

        adicionais.nomes.forEach(function(item) {
            const li = document.createElement("li");
            li.textContent = item;
            lista.appendChild(li);
        });

        cartao.appendChild(lista);
    }

    if (observacoes.value.trim() !== "") {
        const obs = document.createElement("p");
        obs.textContent = "Obs.: " + observacoes.value;
        cartao.appendChild(obs);
    }

    const valor = document.createElement("p");

    valor.classList.add("subtotal");
    valor.textContent = "Subtotal: " +
        subtotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    cartao.appendChild(valor);

    const botao = document.createElement("button");
    botao.textContent = "Remover";

    botao.addEventListener("click", function() {
        cartao.remove();
        atualizarTotal();
    });

    cartao.appendChild(botao);

    document.getElementById("lista-pedidos").appendChild(cartao);

    mensagens.textContent = "Pedido adicionado!";

    atualizarTotal();

    this.reset();

    document.getElementById("valor-pimenta").textContent = "0";
});

atualizarTotal();