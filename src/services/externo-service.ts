// Chamadas às rotas /externo do NOSSO back-end, que por sua vez
// consulta a API TheSportsDB (a chave da API fica escondida no back).

const API_URL = process.env.NEXT_PUBLIC_API_URL

// Jogador como o nosso back devolve em GET /externo/jogadores
export interface JogadorExterno {
    id: string
    nome: string
    time: string | null
    posicao: string | null
    nacionalidade: string | null
    fotoUrl: string | null
    dataNascimento: string | null
}

// Time como o nosso back devolve em GET /externo/times
export interface TimeExterno {
    id: string
    nome: string
    liga: string | null
    pais: string | null
    escudoUrl: string | null
}

// Mesmos ajudantes do jogadores-service.ts: token do login no header
function getToken() {
    return localStorage.getItem("token")
}

function headersAutenticados() {
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    }
}

// Se o back respondeu erro (400, 401, 503...), lança um Error com a mensagem dele.
// Ex.: 503 -> "A API externa está indisponível. Preencha os dados manualmente."
async function verificarResposta(response: Response) {
    if (!response.ok) {
        const erro = await response.json().catch(() => null)
        throw new Error(erro?.message ?? "Erro ao se comunicar com o servidor")
    }
}

export async function buscarJogadoresExternos(busca: string): Promise<JogadorExterno[]> {
    const params = new URLSearchParams({ busca })

    const response = await fetch(`${API_URL}/externo/jogadores?${params.toString()}`, {
        headers: headersAutenticados()
    })

    await verificarResposta(response)
    return response.json()
}

export async function buscarTimesExternos(busca: string): Promise<TimeExterno[]> {
    const params = new URLSearchParams({ busca })

    const response = await fetch(`${API_URL}/externo/times?${params.toString()}`, {
        headers: headersAutenticados()
    })

    await verificarResposta(response)
    return response.json()
}
