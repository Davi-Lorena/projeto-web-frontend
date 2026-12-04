"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { FormFiltros } from "@/components/FormFiltros"
import { ModalConfirmacao } from "@/components/ModalConfirmacao"
import { TabelaJogadores } from "@/components/TabelaJogadores"
import { deleteJogador, getJogadores, getTimes } from "@/services/jogadores-service"
import { FiltrosJogadores, Jogador } from "@/tipos/jogador"

export default function JogadoresPage() {

    const [jogadores, setJogadores] = useState<Jogador[]>([])
    const [times, setTimes] = useState<string[]>([])
    const [filtros, setFiltros] = useState<FiltrosJogadores>({})
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState<string | null>(null)

    const [versao, setVersao] = useState(0)

    const [jogadorParaExcluir, setJogadorParaExcluir] = useState<Jogador | null>(null)
    const [excluindo, setExcluindo] = useState(false)

    // Busca os jogadores sempre que os filtros mudam
    useEffect(() => {
        // Evita que uma resposta antiga sobrescreva uma mais nova (ex.: filtros trocados rápido)
        let ativo = true

        async function carregarJogadores() {
            try {
                setCarregando(true)
                setErro(null)

                const dados = await getJogadores(filtros)

                if (ativo) setJogadores(dados)
            } 
            catch (error) {
                if (ativo) {
                    const mensagem = error instanceof Error ? error.message : "Erro ao carregar jogadores"
                    setErro(mensagem)
                    toast.error(mensagem)
                }
            } 
            finally {
                if (ativo) setCarregando(false)
            }
        }

        carregarJogadores()

        return () => {
            ativo = false
        }

    }, [filtros, versao])

    // Busca a lista de times para o select do filtro
    useEffect(() => {
        let ativo = true

        getTimes()
            .then((lista) => {
                if (!ativo) return

                setTimes(lista)

                // Se o time que estava filtrado deixou de existir (o último jogador dele foi excluído), tira esse filtro para a lista não ficar vazia sem motivo
                setFiltros((atual) => atual.time && !lista.includes(atual.time) ? { ...atual, time: "" } : atual)
            })
            .catch(() => {
                // Se falhar, o select fica só com "Todos os times". O erro já aparece na lista
            })

        return () => {
            ativo = false
        }
    }, [versao])

    async function confirmarExclusao() {
        if (!jogadorParaExcluir) return

        try {
            setExcluindo(true)

            await deleteJogador(jogadorParaExcluir.id)

            toast.success("Jogador excluído com sucesso.")
            setJogadorParaExcluir(null)
            setVersao((atual) => atual + 1)
        } 
        catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao excluir jogador")
        } 
        finally {
            setExcluindo(false)
        }
    }

    const temFiltro = Boolean(filtros.busca || filtros.time || filtros.divisao)

    return (
        <main className="container-page px-5 py-8 md:p-10">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-4xl md:text-5xl">Jogadores</h1>

                <Link href="/jogadores/novo" className="btn btn-primary">
                    <span className="md:hidden">Cadastrar</span>
                    <span className="hidden md:inline">Cadastrar jogador</span>
                </Link>
            </div>

            <div className="mt-6">
                <FormFiltros times={times} onFiltrar={setFiltros} />
            </div>

            <section className="mt-6" aria-live="polite">
                {carregando && (
                    <p role="status" className="text-muted">Carregando jogadores...</p>
                )}

                {!carregando && erro && (
                    <div className="card">
                        <p className="text-error">{erro}</p>
                        <button
                            type="button"
                            className="btn btn-secondary mt-4"
                            onClick={() => setVersao((atual) => atual + 1)}
                        >
                            Tentar novamente
                        </button>
                    </div>
                )}

                {!carregando && !erro && jogadores.length === 0 && (
                    <div className="card">
                        <p>
                            {temFiltro
                                ? "Nenhum jogador encontrado com esses filtros."
                                : "Você ainda não cadastrou nenhum jogador."}
                        </p>
                        {!temFiltro && (
                            <Link href="/jogadores/novo" className="mt-3 inline-block font-semibold">
                                Cadastrar o primeiro jogador
                            </Link>
                        )}
                    </div>
                )}

                {!carregando && !erro && jogadores.length > 0 && (
                    <>
                        <TabelaJogadores jogadores={jogadores} onExcluir={setJogadorParaExcluir} />

                        <p className="mt-4 text-sm text-muted">
                            Mostrando {jogadores.length} {jogadores.length === 1 ? "jogador" : "jogadores"}
                        </p>
                    </>
                )}
            </section>

            <ModalConfirmacao
                aberto={jogadorParaExcluir !== null}
                titulo="Excluir jogador"
                mensagem={`Tem certeza que deseja excluir ${jogadorParaExcluir?.nome ?? ""}? Esta ação não pode ser desfeita.`}
                textoConfirmar="Excluir"
                carregando={excluindo}
                onConfirmar={confirmarExclusao}
                onCancelar={() => setJogadorParaExcluir(null)}
            />
        </main>
    )
}