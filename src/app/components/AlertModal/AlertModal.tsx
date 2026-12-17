"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import type { ActualiteModale } from "@/sanity/lib/queries";

// Même habillage que la modale « Lire + »
import "../ReadMore/styles.scss";
import "./styles.scss";

const STORAGE_PREFIX = "alerte-modale-fermee:";

// Le stockage local peut être refusé (navigation privée, réglages) : dans ce cas
// la fenêtre réapparaît à la visite suivante, sans faire planter la page.
const isDismissed = (id: string) => {
  try {
    return localStorage.getItem(STORAGE_PREFIX + id) !== null;
  } catch {
    return false;
  }
};

const remember = (id: string) => {
  try {
    localStorage.setItem(STORAGE_PREFIX + id, "1");
  } catch {}
};

// Fenêtre ouverte à l'arrivée sur le site, jusqu'à sa première fermeture
const AlertModal = ({ _id, titre, texte }: ActualiteModale) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open || isDismissed(_id)) return;
    dialog.showModal();
    // Sans cela, la croix reçoit le focus d'office et apparaît encadrée.
    // Tab y mène ensuite, avec son contour de focus.
    panelRef.current?.focus();
  }, [_id]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="read-more-modal"
      aria-labelledby={titleId}
      // Couvre tous les modes de fermeture (bouton, lien, Échap)
      onClose={() => remember(_id)}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="read-more-modal__panel alert-modal__panel"
      >
        <button
          type="button"
          className="read-more-modal__close"
          onClick={close}
          aria-label="Fermer"
        >
          &times;
        </button>
        <h2 id={titleId} className="read-more-modal__title">
          {titre}
        </h2>
        <p className="read-more-modal__text">{texte}</p>
        <p className="alert-modal__hint">
          Ce message reste disponible dans la rubrique{" "}
          <Link href="/#actualite-importante" onClick={close}>
            Actualité importante
          </Link>
          .
        </p>
      </div>
    </dialog>
  );
};

export default AlertModal;
