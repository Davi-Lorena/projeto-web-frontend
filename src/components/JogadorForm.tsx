"use client"

import { divisoes, jogadorSchema, posicoes } from "@/app/schemas/jogador-schema";
import { BuscaJogadorExterno, DadosExternos } from "@/components/BuscaJogadorExterno";
import { CreateJogadorDTO, Jogador } from "@/tipos/jogador";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

interface JogadorFormProps {
    jogadorInicial?: Jogador
    textoBotao: string
    onSubmit: (dados: CreateJogadorDTO) => Promise<void>
    onCancelar: () => void
}

type Campo = "nome" | "time" | "divisao" | "gols" | "posicao" | "fotoUrl"
type ErrosForm = Partial<Record<Campo, string>>

export function JogadorForm({ jogadorInicial, textoBotao, onSubmit, onCancelar }: JogadorFormProps) {

    const [nome, setNome] = useState(jogadorInicial?.nome ?? "")
    const [time, setTime] = useState(jogadorInicial?.time ?? "")
    const [divisao, setDivisao] = useState(jogadorInicial?.divisao ?? "")
    const [gols, setGols] = useState(jogadorInicial ? String(jogadorInicial.gols) : "")
    const [posicao, setPosicao] = useState(jogadorInicial?.posicao ?? "")
    const [fotoUrl, setFotoUrl] = useState(jogadorInicial?.fotoUrl ?? "")

    const [erros, setErros] = useState<ErrosForm>({})
    const [enviando, setEnviando] = useState(false)

    // Se a posição salva não está na lista do select (ex.: "Centroavante"), ela entra como uma opção extra.
    const opcoesPosicao: string[] = [...posicoes]
    if (posicao && !opcoesPosicao.includes(posicao)) {
        opcoesPosicao.push(posicao)
    }

    // Chamada pela busca na API externa: preenche os campos com os dados escolhidos
    function usarDadosExternos(dados: DadosExternos) {
        setNome(dados.nome)
        setTime(dados.time)
        setPosicao(dados.posicao)
        setFotoUrl(dados.fotoUrl)
        if (dados.divisao) setDivisao(dados.divisao)

        // Limpa os erros antigos desses campos
        setErros((atuais) => ({ ...atuais, nome: undefined, time: undefined, posicao: undefined, fotoUrl: undefined }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const resultado = jogadorSchema.safeParse({
            nome,
            time,
            divisao,
            gols: gols.trim() === "" ? undefined : Number(gols),
            posicao,
            fotoUrl
        })

        if (!resultado.success) {
            const novosErros: ErrosForm = {}

            for (const issue of resultado.error.issues) {
                const campo = issue.path[0] as Campo

                // Guarda só a primeira mensagem de cada campo
                if (!novosErros[campo]) novosErros[campo] = issue.message
            }

            setErros(novosErros)

            // Leva o foco para o primeiro campo com erro
            const ordem: Campo[] = ["nome", "time", "divisao", "gols", "posicao", "fotoUrl"]
            const primeiroComErro = ordem.find((campo) => novosErros[campo])
            if (primeiroComErro) document.getElementById(primeiroComErro)?.focus()

            return
        }

        try {
            setEnviando(true)
            await onSubmit(resultado.data)
        } 
        catch (error) {
            toast.error(error instanceof Error ? error.message : "Erro ao salvar jogador")
        } 
        finally {
            setEnviando(false)
        }
    }
    
    return (
        <>
        {/* A busca na API externa só aparece no cadastro (na edição já existe jogadorInicial) */}
        {!jogadorInicial && <BuscaJogadorExterno onUsarDados={usarDadosExternos} />}

        {/* noValidate desliga as mensagens do navegador, para aparecerem só as do Zod */}
        <form onSubmit={handleSubmit} noValidate className="card grid gap-5 md:grid-cols-6">

            <div className="md:col-span-3">
                <label htmlFor="nome" className="label">Nome</label>
                <input
                    id="nome"
                    name="nome"
                    type="text"
                    className="input"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    aria-invalid={Boolean(erros.nome)}
                />
                {erros.nome && <p className="field-error">{erros.nome}</p>}
            </div>

            <div className="md:col-span-3">
                <label htmlFor="time" className="label">Time</label>
                <input
                    id="time"
                    name="time"
                    type="text"
                    className="input"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    aria-invalid={Boolean(erros.time)}
                />
                {erros.time && <p className="field-error">{erros.time}</p>}
            </div>

            <div className="md:col-span-2">
                <label htmlFor="divisao" className="label">Divisão</label>
                <select
                    id="divisao"
                    name="divisao"
                    className="input"
                    value={divisao}
                    onChange={(event) => setDivisao(event.target.value)}
                    aria-invalid={Boolean(erros.divisao)}
                >
                    <option value="">Selecione</option>
                    {divisoes.map((nomeDivisao) => (
                        <option key={nomeDivisao} value={nomeDivisao}>{nomeDivisao}</option>
                    ))}
                </select>
                {erros.divisao && <p className="field-error">{erros.divisao}</p>}
            </div>

            <div className="md:col-span-2">
                <label htmlFor="gols" className="label">Número de gols</label>
                <input
                    id="gols"
                    name="gols"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    className="input"
                    value={gols}
                    onChange={(event) => setGols(event.target.value)}
                    aria-invalid={Boolean(erros.gols)}
                />
                {erros.gols
                    ? <p className="field-error">{erros.gols}</p>
                    : <p className="mt-1.5 text-xs text-muted">Número inteiro, 0 ou mais.</p>
                }
            </div>

            <div className="md:col-span-2">
                <label htmlFor="posicao" className="label">Posição (opcional)</label>
                <select
                    id="posicao"
                    name="posicao"
                    className="input"
                    value={posicao}
                    onChange={(event) => setPosicao(event.target.value)}
                    aria-invalid={Boolean(erros.posicao)}
                >
                    <option value="">Não informada</option>
                    {opcoesPosicao.map((nomePosicao) => (
                        <option key={nomePosicao} value={nomePosicao}>{nomePosicao}</option>
                    ))}
                </select>
                {erros.posicao && <p className="field-error">{erros.posicao}</p>}
            </div>

            <div className="md:col-span-6">
                <label htmlFor="fotoUrl" className="label">URL da foto (opcional)</label>
                <input
                    id="fotoUrl"
                    name="fotoUrl"
                    type="url"
                    className="input"
                    placeholder="https://"
                    value={fotoUrl}
                    onChange={(event) => setFotoUrl(event.target.value)}
                    aria-invalid={Boolean(erros.fotoUrl)}
                />
                {erros.fotoUrl && <p className="field-error">{erros.fotoUrl}</p>}
            </div>

            {/* No celular o botão principal fica em cima. Na ordem do HTML, Cancelar vem primeiro */}
            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 md:col-span-6 md:flex-row md:justify-end">
                <button type="button" className="btn btn-cancel" onClick={onCancelar} disabled={enviando}>
                    Cancelar
                </button>
                <button type="submit" className="btn btn-primary" disabled={enviando}>
                    {enviando ? "Salvando..." : textoBotao}
                </button>
            </div>
        </form>
        </>
    )
}