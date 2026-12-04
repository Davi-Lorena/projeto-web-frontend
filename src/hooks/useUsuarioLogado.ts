"use client";

import { useSyncExternalStore } from "react";

// Avisa o React quando o localStorage muda em outra aba (evento "storage")
function assinar(avisarMudanca: () => void) {
  window.addEventListener("storage", avisarMudanca);
  return () => window.removeEventListener("storage", avisarMudanca);
}

// Lê o nome do usuário que o login salvou no localStorage.
// O useSyncExternalStore é o jeito recomendado pelo React de ler dados
// "de fora" (como o localStorage), sem usar setState dentro de useEffect.
export function useUsuarioLogado() {
  return useSyncExternalStore(
    assinar,
    () => localStorage.getItem("usuario") ?? "", // no navegador
    () => "" // no servidor não existe localStorage
  );
}
