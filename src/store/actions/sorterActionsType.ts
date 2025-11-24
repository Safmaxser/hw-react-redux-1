export const SORT_LIST = 'SORT_LIST' as const;

interface SortListAction {
  type: typeof SORT_LIST;
  payload: {
    field: 'name' | 'price'
  };
}

export type SorterActionTypes = SortListAction;
