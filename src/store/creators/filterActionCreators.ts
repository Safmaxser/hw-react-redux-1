import { SET_SEARCH, CLEAR_SEARCH, START_SEARCH } from '../actions';
import type { FilterActionTypes } from '../actions';

export const setSearch: (search: string) => FilterActionTypes = (search) => {
  return {
    type: SET_SEARCH,
    payload: {search}
  }
}

export const clearSearch: () => FilterActionTypes = () => {
  return {
    type: CLEAR_SEARCH
  }
}

export const startSearch: () => FilterActionTypes = () => {
  return {
    type: START_SEARCH
  }
}
