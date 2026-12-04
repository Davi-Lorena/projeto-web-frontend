"use client"

import { useEffect, useId, useRef } from "react"

interface ModalConfirmacaoProps {
    aberto: boolean
    titulo: string
    mensagem: string
    textoConfirmar: string
    carregando?: boolean
    onConfirmar: () => void
    onCancelar: () => void
}

export function ModalConfirmacao({
    aberto,
    titulo,
    mensagem,
    textoConfirmar,
    carregando = false,
    onConfirmar,
    onCancelar
}: ModalConfirmacaoProps) {

    const dialogRef = useRef<HTMLDialogElement>(null)
    const tituloId = useId()

    useEffect(() => {
        const dialog = dialogRef.current

        if (!dialog) return

        if (aberto && !dialog.open) {
            dialog.showModal()
        }

        if (!aberto && dialog.open) {
            dialog.close()
        }
    }, [aberto])

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={tituloId}
            // Esc dispara o evento "cancel". Em vez de fechar sozinho, avisamos quem usa o modal
            onCancel={(event) => {
                event.preventDefault()
                if (!carregando) onCancelar()
            }}
            className="m-auto w-11/12 max-w-md rounded-2xl border border-border bg-surface p-6 text-text backdrop:bg-black/70"
        >
            <h2 id={tituloId} className="text-[28px]">{titulo}</h2>

            <p className="mt-3 text-text-2">{mensagem}</p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button type="button" className="btn btn-cancel" onClick={onCancelar} disabled={carregando}>
                    Cancelar
                </button>
                <button type="button" className="btn btn-danger" onClick={onConfirmar} disabled={carregando}>
                    {carregando ? "Excluindo..." : textoConfirmar}
                </button>
            </div>
        </dialog>
    )
}