import { createSelector } from 'reselect';
import type { RootState } from '..';
import { selectFilteredServices } from '.';

export const selectFilterStats = createSelector(
  [selectFilteredServices, (state: RootState) => state.services.items],
  (filteredServices, allServices) => ({
    found: filteredServices.length,
    total: allServices.length
  })
);
