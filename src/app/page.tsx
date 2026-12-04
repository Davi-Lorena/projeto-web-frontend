"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";
import { toast } from "sonner";
import { getJogadores } from "@/services/jogadores-service";
import { Jogador } from "@/tipos/jogador";
import {
  golsPorDivisao,
  iniciais,
  rankingDeArtilheiros,
  totalDeGols,
  totalDeTimes,
} from "@/utils/estatisticas";

export default function Dashboard() {
  const [jogadores, setJogadores] = useState<Jogador[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  // Nome do usuário salvo no login (mesmo hook do Header)
  const usuario = useUsuarioLogado();

  // Quando a página abre, busca os jogadores no back
  useEffect(() => {
    getJogadores()
      .then((lista) => setJogadores(lista))
      .catch((error: Error) => {
        setErro(error.message);
        toast.error(error.message);
      })
      .finally(() => setCarregando(false));
  }, []);

  const ranking = rankingDeArtilheiros(jogadores);
  const divisoes = golsPorDivisao(jogadores);
  // A divisão com mais gols vira a barra cheia (100%); as outras ficam proporcionais
  const maiorDivisao = Math.max(...divisoes.map((item) => item.gols), 1);

  // "ana.silva" ou "Ana Silva" vira "ANA" no título
  const primeiroNome = usuario.split(/[\s.]/)[0];

  return (
    <main className="container-page flex flex-col gap-8 px-5 py-8 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>{primeiroNome ? `Olá, ${primeiroNome}` : "Olá!"}</h1>
          <p className="mt-1 text-muted">Veja como está o campeonato dos seus jogadores.</p>
        </div>

        <Link href="/jogadores/novo" className="btn btn-primary hover:text-on-green">
          Cadastrar jogador
        </Link>
      </div>

      {/* Estado de carregamento */}
      {carregando && <p className="text-muted">Carregando jogadores...</p>}

      {/* Estado de erro (ex.: back-end desligado ou sem login) */}
      {!carregando && erro && (
        <div className="card">
          <p className="text-error">{erro}</p>
          <p className="mt-2 text-sm text-muted">
            Confira se o back-end está rodando e se você fez <Link href="/login">login</Link>.
          </p>
        </div>
      )}

      {/* Cards com os números */}
      {!carregando && !erro && (
        <div className="grid gap-5 md:grid-cols-3">
          <div className="card">
            <p className="text-sm text-muted">Jogadores cadastrados</p>
            <p className="stat">{jogadores.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-muted">Times</p>
            <p className="stat">{totalDeTimes(jogadores)}</p>
          </div>
          <div className="card">
            <p className="text-sm text-muted">Gols registrados</p>
            <p className="stat">{totalDeGols(jogadores)}</p>
          </div>
        </div>
      )}

      {/* Nenhum jogador ainda */}
      {!carregando && !erro && jogadores.length === 0 && (
        <div className="card text-center">
          <p className="text-muted">Você ainda não cadastrou nenhum jogador.</p>
        </div>
      )}

      {!carregando && !erro && jogadores.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          {/* Ranking de artilheiros: os 5 com mais gols */}
          <section className="card">
            <h2 className="mb-4">Ranking de artilheiros</h2>
            <ol className="flex flex-col">
              {ranking.map((jogador, posicao) => (
                <li
                  key={jogador.id}
                  className="flex items-center gap-4 border-t border-border py-3 first:border-t-0"
                >
                  <span className="w-6 font-display text-2xl font-bold text-yellow">
                    {posicao + 1}
                  </span>
                  <span className="avatar" aria-hidden="true">
                    {iniciais(jogador.nome)}
                  </span>
                  <div className="flex-1">
                    <Link href={`/jogadores/${jogador.id}`} className="font-semibold text-text">
                      {jogador.nome}
                    </Link>
                    <p className="text-sm text-muted">
                      {jogador.time} · {jogador.divisao}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-bold">
                    {jogador.gols} <span className="text-sm text-muted">gols</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Gols por divisão, com barra de progresso */}
          <section className="card">
            <h2 className="mb-4">Gols por divisão</h2>
            <ul className="flex flex-col gap-4">
              {divisoes.map((item) => (
                <li key={item.divisao}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{item.divisao}</span>
                    <span className="font-semibold">{item.gols}</span>
                  </div>
                  <div className="h-2.5 rounded-[5px] bg-bg">
                    <div
                      className="h-2.5 rounded-[5px] bg-green"
                      style={{ width: `${(item.gols / maiorDivisao) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </main>
  );
}
