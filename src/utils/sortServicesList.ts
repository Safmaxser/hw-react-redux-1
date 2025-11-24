import type { ServiceModel, SortModel } from '../models';

const sortString: (sort: boolean, items: ServiceModel[]) => void = (sort, items) => {
  if (sort) {
    items.sort((a, b) => a.name.toUpperCase().localeCompare(b.name.toUpperCase()));
  } else {
    items.sort((a, b) => b.name.toUpperCase().localeCompare(a.name.toUpperCase()));
  }
}

const sortNumber: (sort: boolean, items: ServiceModel[]) => void = (sort, items) => {
  if (sort) {
    items.sort((a, b) => a.price - b.price);
  } else {
    items.sort((a, b) => b.price - a.price);
  }
}

export const sortServicesList: (sort: SortModel, items: ServiceModel[]) => ServiceModel[] = (sort, items) => {  
  const newsItems = [...items];
  if (sort.name !== null) {
    sortString(sort.name, newsItems);
  }
  if (sort.price !== null) {
    sortNumber(sort.price, newsItems);
  }
  return newsItems;
}
