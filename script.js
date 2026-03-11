const livroForm = document.getElementById("livroForm");
const selecaoForm = document.getElementById("selecaoForm");
const apiUrl = "http://localhost:5074/api/Livros";
const apiUrlAutores = "http://localhost:5074/api/Autores";
const divCards = document.getElementById("cards");

document.addEventListener("DOMContentLoaded", function() {
        const nextBtn = document.getElementById("nextBtn");

        nextBtn.addEventListener("click", function() {
            // Redireciona para a próxima página
            window.location.href = "autor.html";
        });
    });


async function buscarLivros() {
    try{
        const resposta = await fetch(apiUrl);
        if (!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach((dado) => {
            //criar elementos HTML para exibir os dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `<h2>${dado.titulo}</h2>
                              <p>Autor: ${dado.nomeAutor}</p>
                              <p>Preço: R$${dado.precoFinal}</p>`;

            divCards.appendChild(card);
        });
    } catch (error) {
        console.log("Erro ao buscar os dados:", error);
    }
}

async function carregarAutores() {
    try{
        const response = await fetch(apiUrlAutores);
        if (!response.ok){
            throw new Error("Falha ao carregar os autores", response.status);
        }

        const autores = await response.json();

        console.log("Autores carregados com sucesso:", autores);

        const selecaoAutor = document.getElementById("autor");
        selecaoAutor.innerHTML = "<option value = ''>Selecione um autor</option>";
        autores.forEach((autor) => {
            const option = document.createElement("option");
            option.value = autor.id;
            option.textContent = autor.nomeAutor;
            selecaoAutor.appendChild(option);
        });
    } catch (error) {
        console.log(error);
    }
}

async function cadastrarLivro(event) {
    event.preventDefault();

    const titulo = document.getElementById("Titulo").value;
    const isbn = document.getElementById("ISBN").value;
    const precoInicial = parseFloat(document.getElementById("PrecoInicial").value);
    const autorId = parseInt(document.getElementById("AutorId").value);
    try{
        const resposta = await fetch(apiUrl, {
            method: "POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                titulo: titulo,
                isbn: isbn,
                precoBase: precoInicial,
                autorId: autorId
            })
        });
        console.log("Resposta da API:", resposta);
        if (!resposta.ok){
            throw new Error("Erro ao cadastrar o livro");
        }
        const dados = await resposta.json();
        console.log("Livro cadastrado com sucesso:", dados);
        livroForm.reset();
        await buscarLivros();
    } catch(error){
        console.log("Erro ao cadastrar o livro:", error);
    }
}

livroForm.addEventListener("submit", cadastrarLivro);
buscarLivros();
carregarAutores();