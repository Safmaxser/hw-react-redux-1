export const SET_SEARCH ='SET_SEARCH' as const;
export const CLEAR_SEARCH ='CLEAR_SEARCH' as const; 
export const START_SEARCH ='START_SEARCH' as const; 

export interface SetSearchTermAction {
  type: typeof SET_SEARCH;
  payload: {
    search: string
  };
}

interface ClearSearchAction {
  type: typeof CLEAR_SEARCH;
}

interface StartSearchAction {
  type: typeof START_SEARCH;
}


export type FilterActionTypes = SetSearchTermAction | ClearSearchAction | StartSearchAction;
