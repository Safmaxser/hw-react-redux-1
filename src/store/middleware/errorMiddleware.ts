import type { Middleware  } from 'redux';
import { SET_VALIDATION_ERROR } from '../actions';
import type { FormActionTypes } from '../actions';
import { clearError } from '../creators';
import type { RootState } from '..';

export const errorMiddleware: Middleware<object, RootState> = ({ dispatch }) => next => action => {
  if ((action as FormActionTypes).type === SET_VALIDATION_ERROR) {
    const result = next(action);
    setTimeout(() => {
      (dispatch as (action: FormActionTypes) => FormActionTypes)(clearError());
    }, 3000);
    return result;
  }
  return next(action);
};
