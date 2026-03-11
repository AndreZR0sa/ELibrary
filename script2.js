const autorForm = document.getElementById("autorForm");
const apiUrl = "http://localhost:5074/api/Autores";

document.addEventListener("DOMContentLoaded", function() {
        const backBtn = document.getElementById("backBtn");

        backBtn.addEventListener("click", function() {
            // Redireciona para a próxima página
            window.location.href = "index.html";
        });
    });

async function cadastrarAutor(event) {
    event.preventDefault();

    const nomeAutor = document.getElementById("nomeAutor").value;
    const biografiaAutor = document.getElementById("biografiaAutor").value;
    try{
        const resposta = await fetch(apiUrl, {
            method: "POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                nomeAutor: nomeAutor,
                biografiaAutor: biografiaAutor
            })
        });
        console.log("Resposta da API:", resposta);
        if (!resposta.ok){
            throw new Error("Erro ao cadastrar o autor");
        }
        const dados = await resposta.json();
        console.log("Autor cadastrado com sucesso:", dados);
        autorForm.reset();
    } catch(error){
        console.log("Erro ao cadastrar o autor:", error);
    }
}

autorForm.addEventListener("submit", cadastrarAutor);