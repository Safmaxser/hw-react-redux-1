import type { Middleware } from 'redux';
import type { History } from 'history';
import type { RootState } from '..';
import { START_SEARCH } from '../actions';
import type { FilterActionTypes } from '../actions';

export const urlSyncMiddleware = (history: History): Middleware<object, RootState> => 
  ({ getState }) => 
  (next) => 
  (action) => {
    const result = next(action);
    const state = getState();
    const typedAction = action as FilterActionTypes;
    if (typedAction.type === START_SEARCH) { 
      const { searchTerm } = state.filter; 
      const currentPath = history.location.pathname;
      const currentSearchParams = new URLSearchParams(history.location.search); 
      if (searchTerm) {
        currentSearchParams.set('filter', searchTerm);
      } else {
        currentSearchParams.delete('filter');
      }
      history.replace(`${currentPath}?${currentSearchParams.toString()}`); 
    }
    return result;
};
