"use client"

import { JogadorForm } from "@/components/JogadorForm"
import { createJogador } from "@/services/jogadores-service"
import { CreateJogadorDTO } from "@/tipos/jogador"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export default function NovoJogadorPage() {

    const router = useRouter()

    const [formKey, setFormKey] = useState(0)

    async function cadastrar(dados: CreateJogadorDTO) {
        await createJogador(dados)

        toast.success("Jogador cadastrado com sucesso")
        setFormKey((atual) => atual + 1)
        router.push("/jogadores")
    }

    function cancelar() {
        setFormKey((atual) => atual + 1)
        router.push("/jogadores")
    }

    return (
        <main className="container-narrow px-5 py-8 md:p-10">

            <Link href="/jogadores" className="text-sm font-medium">
                ← Voltar para jogadores 
            </Link>

            <h1 className="mt-4 mb-6 text-4xl md:text-5xl">Cadastrar jogador</h1>

            <JogadorForm
                key={formKey}
                textoBotao="Salvar jogador"
                onSubmit={cadastrar}
                onCancelar={cancelar}
            />
        </main>
    )
}