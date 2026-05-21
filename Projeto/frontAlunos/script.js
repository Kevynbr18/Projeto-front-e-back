const API_URL = "http://localhost:8080/alunos";

const form = document.getElementById("formAluno");
const lista = document.getElementById("lista");
let alunoEditando = null;
let grafico = null;

const $ = (id) => document.getElementById(id);

const getValue = (id) => $(id)?.value ?? "";
const setValue = (id, value) => {
    const el = $(id);
    if (el) el.value = value ?? "";
};

function validarFormulario() {
    const nome = getValue("nome").trim();
    const n1 = Number(getValue("nota1"));
    const n2 = Number(getValue("nota2"));

    const notaValida = (n) => !Number.isNaN(n) && n >= 0 && n <= 10;

    if (nome.length < 2) {
        alert("O nome precisa de pelo menos 2 letras.");
        return false;
    }

    if (!notaValida(n1) || !notaValida(n2)) {
        alert("Notas devem estar entre 0 e 10.");
        return false;
    }

    return true;
}


async function request(url, options = {}) {
    try {
        const res = await fetch(url, options);

        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }

        if (res.status === 204) {
            return null;
        }

        const text = await res.text();

        if (!text) {
            return null;
        }

        return JSON.parse(text);

    } catch (err) {
        console.error(err);
        alert("Erro na comunicação com o servidor");
        return null;
    }
}

const api = {
    getAll: () => request(API_URL),

    getById: (id) => request(`${API_URL}/${id}`),

    save: (aluno, id) =>
        request(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(aluno)
        }),

    delete: (id) =>
        request(`${API_URL}/${id}`, { method: "DELETE" })
};

function calcularMedia(aluno) {
    return (aluno.nota1 + aluno.nota2) / 2;
}

function corMedia(media) {
    if (media >= 7) return "#00ff5e";
    if (media >= 5) return "#f59e0b";
    return "#ff0000";
}


function criarCard(aluno) {
    const media = calcularMedia(aluno);

    return `
        <div class="card" data-id="${aluno.id}">
            <h3>${aluno.nome}</h3>

            <p>Nota 1: ${aluno.nota1}</p>
            <p>Nota 2: ${aluno.nota2}</p>

            <p style="color:${corMedia(media)}; font-weight:bold; font-size:18px;">
                Média: ${media.toFixed(1)}
            </p>

            <button class="editar">Editar</button>
            <button class="excluir">Excluir</button>
        </div>
    `;
}

function renderAlunos(alunos) {
    lista.innerHTML = alunos.map(criarCard).join("");
}


async function editarAluno(id) {
    const aluno = await api.getById(id);
    if (!aluno) return;

    setValue("nome", aluno.nome);
    setValue("nota1", aluno.nota1);
    setValue("nota2", aluno.nota2);

    alunoEditando = id;
    form.querySelector("button[type='submit']").innerText = "Atualizar";
}

async function excluirAluno(id) {
    await api.delete(id);
    await carregarAlunos();
}

function resetForm() {
    alunoEditando = null;
    form.reset();
    form.querySelector("button[type='submit']").innerText = "Cadastrar";
}

lista.addEventListener("click", async (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    const id = card.dataset.id;

    if (e.target.classList.contains("editar")) {
        await editarAluno(id);
    }

    if (e.target.classList.contains("excluir")) {
        await excluirAluno(id);
    }
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    const aluno = {
        nome: getValue("nome"),
        nota1: Number(getValue("nota1")),
        nota2: Number(getValue("nota2"))
    };

    await api.save(aluno, alunoEditando);

    resetForm();
    await carregarAlunos();
});


async function carregarAlunos() {
    const alunos = await api.getAll();
    if (!alunos) return;

    renderAlunos(alunos);

    if (typeof criarGrafico === "function") {
    criarGrafico(alunos);
    }
}

function criarGrafico(alunos) {
    const ctx = document.getElementById("graficoNotas");

    if (!ctx) return;

    const nomes = alunos.map(aluno => aluno.nome);
    const medias = alunos.map(aluno => calcularMedia(aluno));

    if (grafico) {
        grafico.destroy();
    }

    grafico = new Chart(ctx, {
        type: "bar",
        data: {
            labels: nomes,
            datasets: [{
                label: "Média dos alunos",
                data: medias,
                backgroundColor: medias.map(media => corMedia(media))
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Média: ${context.raw.toFixed(1)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#ffffff"
                    },
                    grid: {
                        color: "rgba(255, 255, 255, 0.2)"
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 10,
                    ticks: {
                        stepSize: 1,
                        color: "#ffffff"
                    },
                    grid: {
                        color: "rgba(255, 255, 255, 0.2)"
                    }
                }
            }
        }
    });
}

carregarAlunos();