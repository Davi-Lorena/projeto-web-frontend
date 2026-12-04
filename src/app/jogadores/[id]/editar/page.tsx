"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { JogadorForm } from "@/components/JogadorForm"
import { getJogadorById, updateJogador } from "@/services/jogadores-service"
import { CreateJogadorDTO, Jogador } from "@/tipos/jogador"

export default function EditarJogadorPage() {

    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const [jogador, setJogador] = useState<Jogador | null>(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState<string | null>(null)

    // Busca o jogador para preencher o formulário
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

    async function salvar(dados: CreateJogadorDTO) {
        await updateJogador(id, dados)

        toast.success("Jogador atualizado com sucesso.")
        router.push("/jogadores")
    }

    return (
        <main className="container-narrow px-5 py-8 md:p-10">

            <Link href="/jogadores" className="text-sm font-medium">
                ← Voltar para jogadores
            </Link>

            <h1 className="mt-4 mb-6 text-4xl md:text-5xl">Editar jogador</h1>

            {carregando && (
                <p role="status" className="text-muted">Carregando jogador...</p>
            )}

            {!carregando && erro && (
                <div className="card">
                    <p className="text-error">{erro}</p>
                    <Link href="/jogadores" className="mt-3 inline-block font-semibold">
                        Voltar para a lista de jogadores
                    </Link>
                </div>
            )}

            {!carregando && !erro && jogador && (
                <JogadorForm
                    jogadorInicial={jogador}
                    textoBotao="Salvar alterações"
                    onSubmit={salvar}
                    onCancelar={() => router.push("/jogadores")}
                />
            )}
        </main>
    )
}
