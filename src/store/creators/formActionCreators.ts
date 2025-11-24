import { SET_FORM_FIELD, START_EDITING, CANCEL_EDITING, CLEAR_FORM,
  SET_VALIDATION_ERROR, CLEAR_ERROR, OPEN_MODAL, CLOSE_MODAL, ANIMATION } from '../actions';
import type { FormActionTypes } from '../actions';
import type { ServiceModel } from '../../models';

export const setFormField: (field: 'name' | 'price', value: string) => FormActionTypes = (field, value) => {
  return {
    type: SET_FORM_FIELD,
    payload: {field, value}
  }
}

export const startEditing: (service: ServiceModel) => FormActionTypes = (service) => {
  return {
    type: START_EDITING,
    payload: {service}
  }
}

export const cancelEditing: () => FormActionTypes = () => {
  return {
    type: CANCEL_EDITING
  }
}

export const clearForm: () => FormActionTypes = () => {
  return {
    type: CLEAR_FORM
  }
}

export const setValidationError: (field: string, error: string) => FormActionTypes = (field, error) => {
  return {
    type: SET_VALIDATION_ERROR,
    payload: {field, error}
  }
}

export const clearError: () => FormActionTypes = () => {
  return {
    type: CLEAR_ERROR,
  }
}

export const openModal: (id: string) => FormActionTypes = (id) => {
  return {
    type: OPEN_MODAL,
    payload: {id}
  }
}

export const closeModal: () => FormActionTypes = () => {
  return {
    type: CLOSE_MODAL,
  }
}

export const animation: (mode: 'delete' | 'update' | 'add', id: string | null) => FormActionTypes = (mode, id) => {
  return {
    type: ANIMATION,
    payload: {mode, id}
  }
}
