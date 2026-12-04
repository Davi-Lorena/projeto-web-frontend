import { divisoes } from "@/app/schemas/jogador-schema"
import { Jogador } from "@/tipos/jogador"

// Soma os gols de uma lista de jogadores
export function totalDeGols(jogadores: Jogador[]) {
    return jogadores.reduce((soma, jogador) => soma + jogador.gols, 0)
}

// Conta quantos times diferentes existem (o Set ignora repetidos)
export function totalDeTimes(jogadores: Jogador[]) {
    return new Set(jogadores.map((jogador) => jogador.time)).size
}

// Os artilheiros: ordena por gols (maior primeiro) e pega os primeiros
export function rankingDeArtilheiros(jogadores: Jogador[], quantidade = 5) {
    return [...jogadores].sort((a, b) => b.gols - a.gols).slice(0, quantidade)
}

// Soma os gols de cada divisão: [{ divisao: "Série A", gols: 142 }, ...]
export function golsPorDivisao(jogadores: Jogador[]) {
    return divisoes.map((divisao) => ({
        divisao,
        gols: totalDeGols(jogadores.filter((jogador) => jogador.divisao === divisao)),
    }))
}

// Iniciais para o avatar: "Rafael Moura" vira "RM"
export function iniciais(nome: string) {
    const partes = nome.trim().split(/\s+/)
    const primeira = partes[0]?.[0] ?? ""
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ""
    return (primeira + ultima).toUpperCase()
}
