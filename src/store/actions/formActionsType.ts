import type { ServiceModel } from '../../models';

export const SET_FORM_FIELD ='SET_FORM_FIELD' as const;
export const START_EDITING ='START_EDITING' as const;
export const CANCEL_EDITING ='CANCEL_EDITING' as const;
export const CLEAR_FORM ='CLEAR_FORM' as const;
export const SET_VALIDATION_ERROR ='SET_VALIDATION_ERROR' as const;
export const CLEAR_ERROR = 'CLEAR_ERROR' as const;
export const OPEN_MODAL = 'OPEN_MODAL' as const;
export const CLOSE_MODAL = 'CLOSE_MODAL' as const;
export const ANIMATION = 'ANIMATION' as const;

export interface SetFormFieldAction {
  type: typeof SET_FORM_FIELD;
  payload: {
    field: 'name' | 'price',
    value: string
  };
}

interface StartEditingAction {
  type: typeof START_EDITING;
  payload: {
    service: ServiceModel
  };
}

interface CancelEditingAction {
  type: typeof CANCEL_EDITING;
}

interface ClearFormAction {
  type: typeof CLEAR_FORM;
}

interface SetValidationErrorAction {
  type: typeof SET_VALIDATION_ERROR;
  payload: {
    field: string,
    error: string
  };
}

interface ClearErrorAction {
  type: typeof CLEAR_ERROR;
}

interface OpenModalAction {
  type: typeof OPEN_MODAL;
  payload: {
    id: string
  };
}

interface CloseModalAction {
  type: typeof CLOSE_MODAL;
}

interface AnimationAction {
  type: typeof ANIMATION;
  payload: {
    mode: 'delete' | 'update' | 'add',
    id: string | null
  };
}

export type FormActionTypes = SetFormFieldAction | StartEditingAction | CancelEditingAction | ClearFormAction |
  SetValidationErrorAction | ClearErrorAction | OpenModalAction | CloseModalAction | AnimationAction;
