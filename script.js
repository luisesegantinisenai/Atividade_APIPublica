const form = document.getElementById("livroform");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", event => {
    event.preventDefault();

    const titulo = document.getElementById("livro").value.trim();
    if (titulo === "") {
        alert("Por favor, digite o nome de um livro.");
        return;
    }

    atribuirCampos({});
    resultado.textContent = "Buscando...";

    // Endpoint real de busca da Open Library
    const busca = encodeURIComponent(titulo);
    const url = `https://openlibrary.org/search.json?title=${busca}&limit=1`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro HTTP ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // A Open Library retorna os livros dentro de "docs", não "items"
            if (!data.docs || data.docs.length === 0) {
                resultado.textContent = "Livro não encontrado.";
                return;
            }
            const livro = data.docs[0];
            atribuirCampos(livro);
            resultado.textContent = `Encontrado: ${livro.title}`;
        })
        .catch(erro => {
            console.error("Erro ao buscar o livro", erro);
            resultado.textContent = "Erro ao buscar o livro. Verifique sua conexão.";
        });
});

function atribuirCampos(livro) {
    // Nomes exatos das propriedades da Open Library
    document.getElementById("autores").value = livro.author_name?.join(", ") || "";
    // Pega até 3 assuntos; se a API não tiver nenhum para esse livro, avisa
    const generos = livro.subject?.slice(0, 3).join(", ");
    document.getElementById("genero").value = generos || "Gênero não informado na base";
    document.getElementById("classificacao").value = "Não informado pela API";
}

form.addEventListener("reset", () => {
    resultado.textContent = "";
});