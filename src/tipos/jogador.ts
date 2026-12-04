export interface Jogador {
    id: string
    nome: string
    time: string
    divisao: string
    gols: number
    posicao: string | null
    fotoUrl: string | null
    userId: string
    createdAt: string
    updatedAt: string
}

export interface CreateJogadorDTO {
    nome: string
    time: string
    divisao: string
    gols: number
    posicao?: string
    fotoUrl?: string
}

// No PUT o formulário inteiro é enviado, então os campos são os mesmos do cadastro
export type UpdateJogadorDTO = CreateJogadorDTO

export interface FiltrosJogadores {
    busca?: string
    time?: string
    divisao?: string
}