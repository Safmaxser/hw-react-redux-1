import { SORT_LIST } from '../actions';
import type { SorterActionTypes } from '../actions';

export const sortList: (field: 'name' | 'price') => SorterActionTypes = (field) => {
  return {
    type: SORT_LIST,
    payload: {field}
  }
}
