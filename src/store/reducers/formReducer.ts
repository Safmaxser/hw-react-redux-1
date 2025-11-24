import { SET_FORM_FIELD, START_EDITING, CANCEL_EDITING, CLEAR_FORM,
  SET_VALIDATION_ERROR, CLEAR_ERROR, OPEN_MODAL, CLOSE_MODAL, ANIMATION } from '../actions';
import type { FormActionTypes } from '../actions';

export interface FormState {
  name: string;
  price: string;
  editingId: string | null;
  errors: {
    name?: string,
    price?: string
  };
  modalId: string | null;  
  animation: {
    delete: string | null,
    update: string | null,
    add: string | null,
  }
}

const initialState: FormState = {
  name: '',
  price: '',
  editingId: null,
  errors: {},
  modalId: null,
  animation: {
    delete: null,
    update: null,
    add: null
  }
}

export const formReducer = (state: FormState = initialState, action: FormActionTypes): FormState => {      
  switch (action.type) {
    case SET_FORM_FIELD: { 
      const { field, value } = action.payload;
      return {...state, [field]: value};
    }
    case START_EDITING: {
      const { service } = action.payload;
      return {
        ...state,
        name: service.name,
        price: String(service.price),
        editingId: service.id
      };
    }
    case CANCEL_EDITING:
      return {...state, editingId: null};
    case CLEAR_FORM:
      return {...state, name: '', price: ''};
    case SET_VALIDATION_ERROR: {
      const { field, error } = action.payload;
      return {
        ...state,
        errors: {
          ...state.errors,
          [field]: error
        }
      };
    }
    case CLEAR_ERROR:
      return {...state, errors: {}};
    case OPEN_MODAL: {
      const { id } = action.payload;
      return {...state, modalId: id};
    }
    case CLOSE_MODAL:
      return {...state, modalId: null}; 
    case ANIMATION: {
      const { mode, id } = action.payload;
      return {
        ...state,
        animation: {
          ...state.animation,
          [mode]: id
        }
      };
    }   
    default:
      return state;
  }
}
