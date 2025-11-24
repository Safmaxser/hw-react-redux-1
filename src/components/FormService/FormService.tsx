import { nanoid } from 'nanoid';
import type { FormEventHandler, ChangeEventHandler } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { addService, setFormField, clearForm, cancelEditing, setValidationError, animation } from '../../store/creators';
import { validateForm } from '../../utils';

export function FormService() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form);  

  const handleChange: ChangeEventHandler<HTMLInputElement> = event => {
    const { name, value } = event.target;
    if (name === 'name' || name === 'price') {
      dispatch(setFormField(name, value));
    }
  }

  const handleSubmit: FormEventHandler<HTMLFormElement> = event => {
    event.preventDefault();
    const errorMsg = validateForm(form.name, Number(form.price));
    if (errorMsg) {
      dispatch(setValidationError(...errorMsg));
      return
    }
    if (!form.editingId) {
      const newItemId = nanoid();
      dispatch(animation('add', newItemId));
      dispatch(addService(newItemId, form.name, Number(form.price)));
      dispatch(clearForm());
    } else {
      dispatch(animation('update', form.editingId));
    }
  }

  const handleCancel: () => void = () => {
    dispatch(cancelEditing());
    dispatch(clearForm());
  }

  return (
    <form className="repair-service__form" onSubmit={handleSubmit}>
      <div className="repair-service__input-block">
        <label htmlFor="name">Название</label>
        <input type="text" id="name" name="name" onChange={handleChange} value={form.name} />
        <div className="repair-service__error">{form.errors.name}</div>
      </div>
      <div className="repair-service__input-block">
        <label htmlFor="price">Цена</label>
        <input type="number" id="price" name="price" onChange={handleChange} value={form.price} />
        <div className="repair-service__error">{form.errors.price}</div>
      </div>
      <div className="repair-service__btn-form-block">
        <button className="repair-service__btn-form" type="submit">Сохранить</button>
        {form.editingId &&
          <button className="repair-service__btn-form" type="button" onClick={() => handleCancel()}>Отмена</button>
        }
      </div>      
    </form>
  );
}
