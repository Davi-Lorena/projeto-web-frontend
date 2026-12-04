import { CreateJogadorDTO, FiltrosJogadores, Jogador, UpdateJogadorDTO } from "@/tipos/jogador"

const API_URL = process.env.NEXT_PUBLIC_API_URL

function getToken() {
    return localStorage.getItem("token")
}

function headersAutenticados() {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    }
}

async function verificarResposta(response: Response) {
    if (!response.ok) {
        const erro = await response.json().catch(() => null)
        throw new Error(erro?.message ?? "Erro ao se comunicar com o servidor")
    }
}

export async function getJogadores(filtros: FiltrosJogadores = {}) : Promise<Jogador[]> {
    
    // só envia na URL os filtros que o usuario preencheu
    const params = new URLSearchParams()
    if (filtros.busca) params.set("busca", filtros.busca)
    if (filtros.time) params.set("time", filtros.time)
    if (filtros.divisao) params.set("divisao", filtros.divisao)

    const response = await fetch(`${API_URL}/jogadores?${params.toString()}`, {
        headers: headersAutenticados()
    })

    await verificarResposta(response)
    return response.json()
}

export async function getTimes(): Promise<string[]> {

    const response = await fetch(`${API_URL}/jogadores/times`, {
        headers: headersAutenticados()
    })

    await verificarResposta(response)
    return response.json()
}

export async function getJogadorById(id: string): Promise<Jogador> {

    const response = await fetch(`${API_URL}/jogadores/${id}`, {
        headers: headersAutenticados()
    })

    await verificarResposta(response)
    return response.json()
}

export async function createJogador(dados: CreateJogadorDTO): Promise<Jogador> {

    const response = await fetch(`${API_URL}/jogadores`, {
        method: "POST",
        headers: headersAutenticados(),
        body: JSON.stringify(dados)
    })

    await verificarResposta(response)
    return response.json()
}

export async function updateJogador(id: string, dados: UpdateJogadorDTO): Promise<Jogador> {

    const response = await fetch(`${API_URL}/jogadores/${id}`, {
        method: "PUT",
        headers: headersAutenticados(),
        body: JSON.stringify(dados)
    })

    await verificarResposta(response)
    return response.json()
}

export async function deleteJogador(id: string): Promise<void> {

    const response = await fetch(`${API_URL}/jogadores/${id}`, {
        method: "DELETE",
        headers: headersAutenticados()
    })

    await verificarResposta(response)
}