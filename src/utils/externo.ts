// Funções que traduzem os dados da API externa (TheSportsDB, em inglês)
// para os valores que o nosso formulário aceita.

// Traduz a posição da API (ex.: "Left Wing") para uma das opções do formulário
export function traduzirPosicao(posicaoExterna: string): string {
    const p = posicaoExterna.toLowerCase()

    if (p.includes("keeper")) return "Goleiro"
    // Laterais ("Left-Back", "Wing-Back") vêm antes do "Centre-Back" e de "Wing"
    if (p.includes("back") && !p.includes("centre") && !p.includes("center")) return "Lateral"
    if (p.includes("back") || p.includes("defender") || p.includes("sweeper")) return "Zagueiro"
    if (p.includes("midfield")) return "Meio-campo"
    if (p.includes("wing") || p.includes("forward") || p.includes("striker")) return "Atacante"

    return ""
}

// "Brazilian Serie A" com país "Brazil" vira "Série A". Outras ligas (ex.: "Italian Serie A") deixam em branco
export function divisaoDaLiga(liga: string, pais: string): string {
    const resultado = /serie ([a-d])/i.exec(liga)

    if (pais === "Brazil" && resultado) return `Série ${resultado[1].toUpperCase()}`

    return ""
}
