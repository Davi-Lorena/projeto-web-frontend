"use client"

import { FormEvent, useState } from "react"
import { divisoes } from "@/app/schemas/jogador-schema"
import { FiltrosJogadores } from "@/tipos/jogador"

interface FormFiltrosProps {
    times: string[]
    onFiltrar: (filtros: FiltrosJogadores) => void
}

export function FormFiltros({ times, onFiltrar }: FormFiltrosProps) {

    const [busca, setBusca] = useState("")
    const [time, setTime] = useState("")
    const [divisao, setDivisao] = useState("")

    // Se o time escolhido deixou de existir na lista (ex.: o último jogador dele foi excluído),
    // o select volta para "Todos os times"
    const timeSelecionado = times.includes(time) ? time : ""

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        onFiltrar({ busca: busca.trim(), time: timeSelecionado, divisao })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 md:flex-row md:items-end"
        >
            <div className="flex-1">
                <label htmlFor="busca" className="label">Buscar por nome</label>
                <input
                    id="busca"
                    type="text"
                    className="input"
                    placeholder="Ex.: Hulk"
                    value={busca}
                    onChange={(event) => setBusca(event.target.value)}
                />
            </div>

            <div className="md:w-56">
                <label htmlFor="time" className="label">Time</label>
                <select
                    id="time"
                    className="input"
                    value={timeSelecionado}
                    onChange={(event) => setTime(event.target.value)}
                >
                    <option value="">Todos os times</option>
                    {times.map((nomeTime) => (
                        <option key={nomeTime} value={nomeTime}>{nomeTime}</option>
                    ))}
                    
                </select>
            </div>

            <div className="md:w-44">
                <label htmlFor="divisao" className="label">Divisão</label>
                <select
                    id="divisao"
                    className="input"
                    value={divisao}
                    onChange={(event) => setDivisao(event.target.value)}
                >
                    <option value="">Todas</option>
                    {divisoes.map((nomeDivisao) => (
                        <option key={nomeDivisao} value={nomeDivisao}>{nomeDivisao}</option>
                    ))}
                </select>
            </div>

            <button type="submit" className="btn btn-secondary">
                Filtrar
            </button>
        </form>
    )
}