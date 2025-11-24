import { useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { updateService, deleteService, clearForm, cancelEditing, startEditing, openModal, animation } from '../../store/creators';
import type { ServiceModel } from '../../models';
import { getHighlightedParts } from '../../utils';
import { useAnimation } from '../../hooks';

export type ItemServicesProps = {
  item: ServiceModel
}

export function ItemServices({ item }: ItemServicesProps) {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form); 
  const searchTerm = useAppSelector((state) => state.filter.searchTerm); 
  const itemRef = useRef<HTMLLIElement>(null);  

  const handleDelete: (id: string | null) => void = id => {
    if (!id) return;
    dispatch(animation('delete', null));
    dispatch(deleteService(id));
    if (form.editingId === id) {
      dispatch(cancelEditing());
      dispatch(clearForm());
    }
  }  

  const handleUpdate: () => void = () => {
    dispatch(updateService(item.id, form.name, Number(form.price)));
    dispatch(clearForm());
    dispatch(cancelEditing());
    dispatch(animation('update', null));
  }

  const handleEdit: (item: ServiceModel) => void = item => {
    dispatch(startEditing(item));    
  }

  const handleOpenModal: (id: string) => void = id => {
    dispatch(openModal(id));
  }  

  useAnimation(
    itemRef,
    form.animation.delete === item.id,
    'opacity',
    form.animation.delete,
    () => handleDelete(item.id)
  );

  useAnimation(
    itemRef,
    form.animation.update === item.id,
    'background-color',
    form.animation.update,
    () => handleUpdate()
  );

  useEffect(() => {
    if (form.animation.add !== item.id) return;
    dispatch(animation('add', null));
  }, [form.animation.add, item.id, dispatch]);

  return (
    <li
      className={`repair-service__item
        ${item.id === form.animation.delete ? 'deleting' : ''}
        ${item.id === form.animation.update ? 'updating' : ''}
        ${item.id === form.animation.add ? 'adding' : ''}`}
      ref={itemRef}
    >
      <div>
        {getHighlightedParts(item.name, searchTerm).map((part, index) => (
          part.highlight ? (
            <mark key={index} className="highlight">
                {part.text}
            </mark>
          ) : (
            <span key={index}>{part.text}</span>
          )
        ))}
      </div>
      <div className="repair-service__price">
        {item.price} <span className="repair-service__currency">руб.</span>
      </div>          
      <div className="repair-service__btn-item-block">
        <button className="repair-service__btn-item" type="button" onClick={() => handleEdit(item)}>🖊</button>
        <button className="repair-service__btn-item" type="button" onClick={() => handleOpenModal(item.id)}>🗑</button>
      </div>
    </li>
  );
}
