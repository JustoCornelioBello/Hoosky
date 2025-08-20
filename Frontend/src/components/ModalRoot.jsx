import React from "react";
import { useModal } from "../context/ModalContext";
import GrupoDetalleModal from "./GrupoDetalleModal";

export default function ModalRoot({ onChanged }) {
  const { groupDetailsId, closeGroupDetails } = useModal();

  return (
    <>
      {groupDetailsId && (
        <GrupoDetalleModal
          groupId={groupDetailsId}
          onClose={closeGroupDetails}
          onChanged={onChanged}
        />
      )}
    </>
  );
}
