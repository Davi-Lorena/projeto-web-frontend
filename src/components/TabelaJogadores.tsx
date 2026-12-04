import Link from "next/link"
import { JogadorAvatar } from "@/components/JogadorAvatar"
import { Jogador } from "@/tipos/jogador"

interface TabelaJogadoresProps {
    jogadores: Jogador[]
    onExcluir: (jogador: Jogador) => void
}

export function TabelaJogadores({ jogadores, onExcluir }: TabelaJogadoresProps) {
    return (
        <>
            {/* Telas grandes: tabela */}
            <div className="card hidden overflow-x-auto p-0 md:block">
                <table className="table">
                    <caption className="sr-only">Lista de jogadores</caption>
                    
                    <thead>
                        <tr>
                            <th>Jogador</th>
                            <th>Time</th>
                            <th>Divisão</th>
                            <th className="text-right">Gols</th>
                            <th className="text-right">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {jogadores.map((jogador) => (
                            <tr key={jogador.id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <JogadorAvatar nome={jogador.nome} fotoUrl={jogador.fotoUrl} />
                                        <Link
                                            href={`/jogadores/${jogador.id}`}
                                            className="font-semibold text-text hover:text-green-light"
                                        >
                                            {jogador.nome}
                                        </Link>
                                    </div>
                                </td>
                                <td className="text-text-2">{jogador.time}</td>
                                <td className="text-text-2">{jogador.divisao}</td>
                                <td className="text-right font-display text-2xl font-bold">{jogador.gols}</td>
                                <td>
                                    <div className="flex justify-end gap-4">
                                        <Link
                                            href={`/jogadores/${jogador.id}/editar`}
                                            className="font-semibold"
                                            aria-label={`Editar ${jogador.nome}`}
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => onExcluir(jogador)}
                                            className="cursor-pointer font-semibold text-error"
                                            aria-label={`Excluir ${jogador.nome}`}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Celular: um card por jogador */}
            <ul className="grid gap-4 md:hidden">
                {jogadores.map((jogador) => (
                    <li key={jogador.id} className="card overflow-hidden p-0">
                        <div className="flex items-center gap-3 p-4">
                            <JogadorAvatar nome={jogador.nome} fotoUrl={jogador.fotoUrl} />

                            <div className="min-w-0 flex-1">
                                <Link
                                    href={`/jogadores/${jogador.id}`}
                                    className="block truncate font-semibold text-text hover:text-green-light"
                                >
                                    {jogador.nome}
                                </Link>
                                <p className="truncate text-sm text-muted">
                                    {jogador.time} · {jogador.divisao}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="font-display text-3xl font-bold leading-none">{jogador.gols}</p>
                                <p className="text-xs text-muted">gols</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 border-t border-border">
                            <Link
                                href={`/jogadores/${jogador.id}/editar`}
                                className="border-r border-border py-3 text-center font-semibold"
                                aria-label={`Editar ${jogador.nome}`}
                            >
                                Editar
                            </Link>
                            <button
                                type="button"
                                onClick={() => onExcluir(jogador)}
                                className="cursor-pointer py-3 font-semibold text-error"
                                aria-label={`Excluir ${jogador.nome}`}
                            >
                                Excluir
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    )
}