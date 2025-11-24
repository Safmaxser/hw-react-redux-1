export const ADD_SERVICE ='ADD_SERVICE' as const;
export const UPDATE_SERVICE ='UPDATE_SERVICE' as const; 
export const DELETE_SERVICE ='DELETE_SERVICE' as const;

export interface AddServiceAction {
  type: typeof ADD_SERVICE;
  payload: {
    id: string,
    name: string,
    price: number
  };
}

interface UpdateServiceAction {
  type: typeof UPDATE_SERVICE;
  payload: {
    id: string,
    name: string,
    price: number
  };
}

interface DeleteServiceAction {
  type: typeof DELETE_SERVICE;
  payload: { id: string };
}

export type ServiceActionTypes = AddServiceAction | UpdateServiceAction | DeleteServiceAction;
