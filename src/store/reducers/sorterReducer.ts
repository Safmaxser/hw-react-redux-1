import { SORT_LIST } from '../actions';
import type { SortModel } from '../../models';
import type { SorterActionTypes } from '../actions';
import { nextSortValue } from '../../utils';

export interface SorterState {
  sort: SortModel
}

const initialState: SorterState = {
  sort: {
    name: null,
    price: null
  }
}

export const sorterReducer = (state: SorterState = initialState, action: SorterActionTypes): SorterState => {      
  switch (action.type) {    
    case SORT_LIST: {
      const { field } = action.payload;
      const newSort = nextSortValue(state.sort[field]);  
      return {
        ...state,
        sort: {
          name: null,
          price: null,
          [field]: newSort
        }
      };
    }
    default:
      return state;
  }
}
