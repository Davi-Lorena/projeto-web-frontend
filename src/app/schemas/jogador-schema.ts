import z from "zod"

export const divisoes = ["Série A", "Série B", "Série C", "Série D"] as const
export const posicoes = ["Goleiro", "Zagueiro", "Lateral", "Meio-campo", "Atacante"] as const

export const jogadorSchema = z.object({
    nome: z.string().trim().min(1, {message: "Informe o nome do jogador."}).max(60, {message: "O nome deve ter no máximo 60 caracteres."}),
    time: z.string().trim().min(1, {message: "Informe o time."}).max(60, {message: "O time deve ter no máximo 60 caracteres."}),
    divisao: z.enum(divisoes, {message: "Selecione a divisão."}),
    gols: z.number({message: "Informe o número de gols."}).int({message: "Número inteiro, 0 ou mais."}).min(0, {message: "Número inteiro, 0 ou mais."}),
    posicao: z.string().trim().max(30, {message: "A posição deve ter no máximo 30 caracteres."}).optional(),
    fotoUrl: z.union([z.url({message: "Informe uma URL válida (https://...)."}), z.literal("")]).optional()
})