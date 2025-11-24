import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { closeModal, animation } from '../../store/creators';
import { ModalWindow } from '..';

export function ModalDelete() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form);

  const handleDeleteAnimation: (id: string | null) => void = id => {
    dispatch(animation('delete', id));
    dispatch(closeModal());
  }    

  const handleCloseModal: () => void = () => {
    dispatch(closeModal());
  } 

  return (
    <ModalWindow visible={Boolean(form.modalId)} onClose={() => handleCloseModal()}>
      <div className="repair-service__question-block">
        <div className="repair-service__question-text">
          Вы действительно хотите удалить эту позицию?
        </div>
        <div className="repair-service__btn-modal-block">
          <button className="repair-service__btn-modal" type="button" onClick={() => handleDeleteAnimation(form.modalId)}>Да</button>
          <button className="repair-service__btn-modal" type="button" onClick={() => handleCloseModal()}>Отмена</button>
        </div>
      </div>
    </ModalWindow>
  );
}
