import { debounce } from 'lodash';
import type { Middleware  } from 'redux';
import { SET_SEARCH, CLEAR_SEARCH } from '../actions';
import type { FilterActionTypes } from '../actions';
import { startSearch } from '../creators';
import type { RootState } from '..';

export const debounceMiddleware: Middleware<object, RootState> = store => {
  const dispatchSearch = () => {
    const state = store.getState();
    if (state.filter.searchValue !== state.filter.searchTerm) {
      (store.dispatch as (action: FilterActionTypes) => FilterActionTypes)(startSearch());
    }    
  };
  const debouncedDispatches = debounce(dispatchSearch, 300);
  return (next) => 
    (action) => {
      const result = next(action);      
      const typedAction = action as FilterActionTypes;
      if (typedAction.type === SET_SEARCH || typedAction.type === CLEAR_SEARCH) {
        debouncedDispatches();  
      }
      return result;
    };
};   
