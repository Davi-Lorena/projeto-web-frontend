"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { JogadorAvatar } from "@/components/JogadorAvatar"
import { ModalConfirmacao } from "@/components/ModalConfirmacao"
import { deleteJogador, getJogadorById } from "@/services/jogadores-service"
import { Jogador } from "@/tipos/jogador"

export default function DetalheJogadorPage() {

    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const [jogador, setJogador] = useState<Jogador | null>(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState<string | null>(null)

    const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
    const [excluindo, setExcluindo] = useState(false)

    // Busca o jogador sempre que o id da URL mudar
    useEffect(() => {
        let ativo = true

        async function carregarJogador() {
            try {
                setCarregando(true)
                setErro(null)

                const dados = await getJogadorById(id)

                if (ativo) setJogador(dados)
            } 
            catch (error) {
                if (ativo) setErro(error instanceof Error ? error.message : "Erro ao carregar jogador")
            } 
            finally {
                if (ativo) setCarregando(false)
            }
        }

        carregarJogador()

        return () => {
            ativo = false
        }
    }, [id])

    async function excluir() {
        try {
            setExcluindo(true)

            await deleteJogador(id)

            toast.success("Jogador excluído com sucesso.")
            setConfirmandoExclusao(false)
            router.push("/jogadores")
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao excluir jogador")
        } finally {
            setExcluindo(false)
        }
    }

    return (
        <main className="container-narrow px-5 py-8 md:p-10">

            <Link href="/jogadores" className="text-sm font-medium">
                ← Voltar para jogadores
            </Link>

            {carregando && (
                <p role="status" className="mt-6 text-muted">Carregando jogador...</p>
            )}

            {!carregando && erro && (
                <div className="card mt-6">
                    <p className="text-error">{erro}</p>
                    <Link href="/jogadores" className="mt-3 inline-block font-semibold">
                        Voltar para a lista de jogadores
                    </Link>
                </div>
            )}

            {!carregando && !erro && jogador && (
                <>
                    {/* Banner: avatar, nome, time, divisão, posição e gols em destaque */}
                    <section className="relative mt-4 overflow-hidden rounded-2xl border border-border bg-bg-panel p-6 md:p-10">

                        {/* Linhas de campo decorativas (linha do meio e círculo central) */}
                        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[58%] w-0.5 bg-green/20" />
                        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-[58%] hidden size-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-green/20 md:block" />

                        <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
                            <JogadorAvatar nome={jogador.nome} fotoUrl={jogador.fotoUrl} tamanho="grande" />

                            <div className="min-w-0 flex-1">
                                <h1 className="text-[40px] leading-none md:text-[56px]">{jogador.nome}</h1>
                                <p className="mt-2 text-text-2">
                                    {[jogador.time, jogador.divisao, jogador.posicao].filter(Boolean).join(" · ")}
                                </p>
                            </div>

                            <div className="text-center">
                                <p className="font-display text-[72px] leading-none font-bold text-yellow md:text-[96px]">{jogador.gols}</p>
                                <p className="text-text-2">{jogador.gols === 1 ? "gol" : "gols"}</p>
                            </div>
                        </div>
                    </section>

                    {/* Dados do jogador */}
                    <section className="card mt-6">
                        <h2>Dados do jogador</h2>

                        <dl className="mt-4 grid gap-x-12 md:grid-cols-2">
                            <div className="border-b border-border py-3">
                                <dt className="text-[13px] tracking-[0.06em] text-muted uppercase">Time</dt>
                                <dd className="mt-1 text-lg font-semibold">{jogador.time}</dd>
                            </div>
                            <div className="border-b border-border py-3">
                                <dt className="text-[13px] tracking-[0.06em] text-muted uppercase">Divisão</dt>
                                <dd className="mt-1 text-lg font-semibold">{jogador.divisao}</dd>
                            </div>
                            <div className="border-b border-border py-3">
                                <dt className="text-[13px] tracking-[0.06em] text-muted uppercase">Posição</dt>
                                <dd className="mt-1 text-lg font-semibold">{jogador.posicao || "Não informada"}</dd>
                            </div>
                            <div className="border-b border-border py-3">
                                <dt className="text-[13px] tracking-[0.06em] text-muted uppercase">Gols</dt>
                                <dd className="mt-1 text-lg font-semibold">{jogador.gols}</dd>
                            </div>
                        </dl>
                    </section>

                    {/* No celular, "Editar" fica em cima */}
                    <div className="mt-6 flex flex-col-reverse gap-3 md:flex-row md:justify-end">
                        <button type="button" className="btn btn-danger" onClick={() => setConfirmandoExclusao(true)}>
                            Excluir jogador
                        </button>
                        <Link href={`/jogadores/${jogador.id}/editar`} className="btn btn-primary">
                            Editar jogador
                        </Link>
                    </div>

                    <ModalConfirmacao
                        aberto={confirmandoExclusao}
                        titulo="Excluir jogador"
                        mensagem={`Tem certeza que deseja excluir ${jogador.nome}? Esta ação não pode ser desfeita.`}
                        textoConfirmar="Excluir"
                        carregando={excluindo}
                        onConfirmar={excluir}
                        onCancelar={() => setConfirmandoExclusao(false)}
                    />
                </>
            )}
        </main>
    )
}