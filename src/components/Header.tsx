"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUsuarioLogado } from "@/hooks/useUsuarioLogado";

// Itens do menu (igual ao protótipo). Se alguém mudar o nome de uma
// rota/pasta em src/app, é só ajustar o href aqui.
// "curto" é o nome que aparece na barra de abas do celular.
const menu = [
  { href: "/", label: "Dashboard", curto: "Início" },
  { href: "/jogadores", label: "Jogadores", curto: "Jogadores" },
  { href: "/jogadores/novo", label: "Novo jogador", curto: "Novo" },
];

// Diz se um item do menu deve ficar destacado na página atual
function estaAtivo(href: string, pathname: string) {
  // "Jogadores" fica destacado na lista, no detalhe (/jogadores/123)
  // e na edição (/jogadores/123/editar), mas não em "Novo jogador"
  if (href === "/jogadores") {
    return pathname.startsWith("/jogadores") && pathname !== "/jogadores/novo";
  }

  return pathname === href;
}

// Onde o login guarda o token e o usuário (combinar com o Davi)
const TOKEN_KEY = "token";
const USUARIO_KEY = "usuario";

// Logo: bola amarela + "BOLA CHEIA"
function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-[0.04em] text-text hover:text-text"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="var(--yellow)" strokeWidth="2" />
        <path d="M12 7.5l4 2.9-1.5 4.6h-5L8 10.4z" stroke="var(--yellow)" strokeWidth="1.8" />
      </svg>
      Bola Cheia
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  // Nome do usuário salvo no login (lido do localStorage pelo hook)
  const usuario = useUsuarioLogado();

  function sair() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USUARIO_KEY);
    router.push("/login");
  }

  // Tela de login não tem header (ela já tem o logo no painel verde)
  if (pathname === "/login") {
    return null;
  }

  const classeHeader =
    "flex flex-wrap items-center justify-between gap-4 border-b border-border bg-bg-header px-5 py-4 md:px-10";

  // Tela de cadastro: só o logo e o link "Já tenho conta"
  if (pathname === "/cadastro") {
    return (
      <header className={classeHeader}>
        <Logo />
        <Link href="/login" className="text-sm font-semibold">
          Já tenho conta
        </Link>
      </header>
    );
  }

  return (
    <>
      <header className={classeHeader}>
        <Logo />

        {/* Menu do computador: some no celular (hidden) e aparece da tela média pra cima (md:block) */}
        <nav aria-label="Menu principal" className="hidden md:block">
          <ul className="flex gap-2">
            {menu.map((item) => {
              const ativo = estaAtivo(item.href, pathname);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    className={
                      ativo
                        ? "block rounded-lg bg-surface-hi px-4 py-2.5 text-sm font-semibold text-text hover:text-text"
                        : "block rounded-lg px-4 py-2.5 text-sm text-muted hover:text-text"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4 text-sm">
          {usuario && <span className="text-muted">{usuario}</span>}
          <button
            type="button"
            onClick={sair}
            className="cursor-pointer font-semibold text-yellow"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Barra de abas do celular: fica presa embaixo da tela e some no computador (md:hidden) */}
      <nav
        aria-label="Menu principal (celular)"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-bg-header md:hidden"
      >
        <ul className="grid grid-cols-3">
          {menu.map((item) => {
            const ativo = estaAtivo(item.href, pathname);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={ativo ? "page" : undefined}
                  className={
                    ativo
                      ? "block py-4 text-center text-sm font-semibold text-green hover:text-green"
                      : "block py-4 text-center text-sm text-muted hover:text-text"
                  }
                >
                  {item.curto}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
