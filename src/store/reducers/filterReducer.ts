import { SET_SEARCH, CLEAR_SEARCH, START_SEARCH } from '../actions';
import type { FilterActionTypes } from '../actions';

export interface FilterState {
  searchTerm: string,
  searchValue: string
}

const initialState: FilterState = {
  searchTerm: '',
  searchValue: ''
}

export const filterReducer = (state: FilterState = initialState, action: FilterActionTypes): FilterState => {      
  switch (action.type) {
    case SET_SEARCH : {
      const { search } = action.payload;   
      return {
        ...state,
        searchValue: search
      };
    }      
    case CLEAR_SEARCH: 
      return {
        ...state,
        searchValue: ''
      };   
    case START_SEARCH:
      return {
        ...state,
        searchTerm: state.searchValue
      };       
    default:
      return state;
  }
}
