import type { PropsWithChildren, MouseEventHandler } from 'react';

export type ModalWindowProps = PropsWithChildren & {
  visible: boolean;
  onClose: MouseEventHandler<HTMLButtonElement>;
}

export function ModalWindow({ visible, onClose, children }: ModalWindowProps) {
  if (!visible) {
    return null;
  }
  
  return (
    <div className="repair-service__modal-overlay">
      <div className="repair-service__modal-content">
        <button className="repair-service__btn-close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
