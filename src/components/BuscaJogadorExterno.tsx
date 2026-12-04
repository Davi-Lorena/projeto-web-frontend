"use client"

import { JogadorAvatar } from "@/components/JogadorAvatar"
import { buscarJogadoresExternos, buscarTimesExternos, JogadorExterno } from "@/services/externo-service"
import { divisaoDaLiga, traduzirPosicao } from "@/utils/externo"
import { FormEvent, useId, useState } from "react"
import { toast } from "sonner"

// O que o componente entrega para o formulário quando o usuário escolhe um jogador
export interface DadosExternos {
    nome: string
    time: string
    posicao: string
    fotoUrl: string
    divisao?: string
}

interface BuscaJogadorExternoProps {
    onUsarDados: (dados: DadosExternos) => void
}

export function BuscaJogadorExterno({ onUsarDados }: BuscaJogadorExternoProps) {

    // useId cria um id único (o Next 16 mantém páginas escondidas no HTML,
    // então um id fixo poderia apontar para o campo de outra página)
    const idCampo = useId()
    const idMensagem = useId()

    const [busca, setBusca] = useState("")
    const [resultados, setResultados] = useState<JogadorExterno[] | null>(null)
    const [buscando, setBuscando] = useState(false)
    const [erro, setErro] = useState("")
    const [usandoId, setUsandoId] = useState<string | null>(null)

    async function handleBuscar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        // O back responde 400 com menos de 2 letras, então nem chamamos
        if (busca.trim().length < 2) {
            setErro("Digite pelo menos 2 letras para buscar.")
            setResultados(null)
            return
        }

        try {
            setBuscando(true)
            setErro("")
            setResultados(await buscarJogadoresExternos(busca.trim()))
        } catch (error) {
            // Ex.: 503 "A API externa está indisponível. Preencha os dados manualmente."
            // O formulário embaixo continua funcionando manual (RF17)
            setErro(error instanceof Error ? error.message : "Erro ao buscar na API externa.")
            setResultados(null)
        } finally {
            setBuscando(false)
        }
    }

    async function usarDados(jogador: JogadorExterno) {
        setUsandoId(jogador.id)

        // O jogador não traz a liga, então buscamos o time dele para descobrir a divisão.
        // Se não der certo, a divisão fica em branco para o usuário escolher.
        let divisao = ""
        if (jogador.time && jogador.time.length >= 2) {
            try {
                const times = await buscarTimesExternos(jogador.time)
                const time = times.find((t) => t.nome.toLowerCase() === jogador.time!.toLowerCase()) ?? times[0]
                if (time) divisao = divisaoDaLiga(time.liga ?? "", time.pais ?? "")
            } catch {
                // sem divisão, segue o fluxo
            }
        }

        onUsarDados({
            nome: jogador.nome,
            time: jogador.time ?? "",
            posicao: traduzirPosicao(jogador.posicao ?? ""),
            fotoUrl: jogador.fotoUrl ?? "",
            divisao: divisao || undefined
        })

        toast.success("Dados preenchidos. Confira e complete o formulário.")
        setUsandoId(null)
        setResultados(null)
        setBusca("")
    }

    return (
        <section className="card mb-6">
            <h2 className="text-2xl">Buscar na API externa</h2>
            <p className="mt-1 mb-4 text-sm text-muted">
                Digite o nome do jogador para preencher time, posição e foto automaticamente. Se preferir, preencha o formulário abaixo à mão.
            </p>

            <form onSubmit={handleBuscar} noValidate className="flex flex-col gap-3 md:flex-row md:items-end">
                <div className="flex-1">
                    <label htmlFor={idCampo} className="label">Nome do jogador</label>
                    <input
                        id={idCampo}
                        type="text"
                        className="input"
                        placeholder="Ex.: Neymar"
                        value={busca}
                        onChange={(event) => setBusca(event.target.value)}
                        aria-invalid={Boolean(erro)}
                        aria-describedby={erro ? idMensagem : undefined}
                    />
                </div>
                <button type="submit" className="btn btn-secondary" disabled={buscando}>
                    {buscando ? "Buscando..." : "Buscar"}
                </button>
            </form>

            {erro && <p id={idMensagem} className="field-error">{erro}</p>}

            {resultados && resultados.length === 0 && (
                <p className="mt-4 text-sm text-muted">Nenhum jogador encontrado. Confira o nome ou preencha manualmente.</p>
            )}

            {resultados && resultados.length > 0 && (
                <ul className="mt-4 flex flex-col">
                    {resultados.map((jogador) => (
                        <li key={jogador.id} className="flex flex-wrap items-center gap-4 border-t border-border py-3">
                            <JogadorAvatar nome={jogador.nome} fotoUrl={jogador.fotoUrl} />

                            <div className="flex-1">
                                <p className="font-semibold">{jogador.nome}</p>
                                <p className="text-sm text-muted">
                                    {jogador.time ?? "Sem time"}
                                    {jogador.posicao && ` · ${traduzirPosicao(jogador.posicao) || jogador.posicao}`}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="cursor-pointer text-sm font-semibold text-yellow disabled:opacity-60"
                                onClick={() => usarDados(jogador)}
                                disabled={usandoId !== null}
                            >
                                {usandoId === jogador.id ? "Preenchendo..." : "Usar estes dados"}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
