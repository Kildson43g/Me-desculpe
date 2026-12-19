const message = document.getElementById("message");
const heart = document.getElementById("heart");
const doors = document.querySelectorAll(".door");

let typingId = 0;

// MENSAGENS DOS QUATRO ESPAÇOS

const texts = [

    `Sabe uma coisa que eu gosto muito?

É poder ter você na minha vida.
Seu jeitinho, suas manias, seu jeito de falar...
São pequenas coisas que talvez você nem perceba,
mas que fazem eu gostar cada vez mais de você.

Você é muito especial pra mim. ❤️`,

    `Eu acho lindo o seu sorriso.

E talvez você nem tenha ideia do quanto
ele consegue melhorar meu dia.

Gosto de ver você sorrindo,
de ouvir sua risada e de reparar
em cada detalhe seu.

Nunca se esqueça do quanto você é linda. ❤️`,

    `Se tem uma coisa que eu quero,
é continuar vivendo momentos com você.

Quero nossas conversas, nossas brincadeiras,
nossos passeios e até aqueles momentos
em que a gente não precisa dizer nada.

Não precisa ser perfeito.
Só quero que continue sendo nós dois. ❤️`,

    `Meu amor, queria te pedir desculpas pelo que aconteceu ontem. Eu sei que errei em colocar uma partida na frente de um momento em que vc precisava de mim. Na hora eu não sabia que vc tinha discutido com sua mãe, mas isso não muda o fato de que eu poderia ter feito diferente.

Fico mal de pensar que vc talvez tenha precisado de mim e eu não estava lá. Não quero que vc sinta que não pode contar cmg, muito menos que precise deixar de me chamar por medo de eu não ir. Eu quero ser alguém que vc possa contar, tanto nos momentos bons quanto nos dias difíceis. Sei que só falar não adianta, então quero demonstrar isso nas minhas atitudes também. Me desculpa, meu amor. ❤️`

];

// DESENHO DE CORAÇÃO COM CARACTERES

const heartLines = [
"       *****       *****       ",
"    *********** ***********    ",
"  ***************************  ",
" ***************************** ",
" ***************************** ",
"  ***************************  ",
"   *************************   ",
"     *********************     ",
"       *****************       ",
"         *************         ",
"           *********           ",
"             *****             ",
"               *               "
];

function drawHeart() {
    heart.textContent = heartLines
        .map(line => line.replaceAll("*", "♥"))
        .join("\n");
}

// EFEITO DE DIGITAÇÃO

function typeText(text) {
    typingId++;

    const currentId = typingId;

    message.textContent = "";
    heart.textContent = "";

    let index = 0;

    function write() {
        if (currentId !== typingId) return;

        if (index < text.length) {
            message.textContent += text.charAt(index);
            index++;

            let delay = text.charAt(index - 1) === "\n" ? 120 : 27;

            setTimeout(write, delay);
        } else {
            drawHeart();
        }
    }

    write();
}

// ABRIR OS ESPAÇOS

doors.forEach((door) => {

    door.addEventListener("click", () => {

        const index = Number(door.dataset.index);

        doors.forEach(d => d.classList.remove("active"));

        door.classList.add("active");

        typeText(texts[index]);

        if (window.innerWidth < 600) {
            document.querySelector(".screen").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });

});

// ESTRELAS NO FUNDO

const stars = document.getElementById("stars");

for (let i = 0; i < 55; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "." : "*";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.fontSize = (Math.random() * 8 + 5) + "px";

    stars.appendChild(star);
}

// DESENHO INICIAL

drawHeart();
