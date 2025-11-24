import { createSelector } from 'reselect';
import type { RootState } from '..';
import { selectFilteredServices } from '.';
import { sortServicesList } from '../../utils';

export const selectSortedServices = createSelector(
  [selectFilteredServices, (state: RootState) => state.sorter.sort],
  (filteredServices, sort) => {
    return sortServicesList(sort, filteredServices);
  }
);
