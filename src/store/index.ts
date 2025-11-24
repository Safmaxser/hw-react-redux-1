import { combineReducers, createStore, applyMiddleware } from 'redux';
import type { AnyAction, Reducer } from 'redux';
import { servicesReducer, filterReducer, sorterReducer, formReducer } from './reducers';
import { loadState } from '../utils/localStorage';
import { history } from '../utils/history'; 
import { errorMiddleware, persistMiddleware, debounceMiddleware, urlSyncMiddleware } from './middleware';

const rootReducer = combineReducers({
  services: servicesReducer as Reducer<ReturnType<typeof servicesReducer>, AnyAction>,  
  filter: filterReducer as Reducer<ReturnType<typeof filterReducer>, AnyAction>,  
  sorter: sorterReducer as Reducer<ReturnType<typeof sorterReducer>, AnyAction>,  
  form: formReducer as Reducer<ReturnType<typeof formReducer>, AnyAction>,  
});

export type RootState = ReturnType<typeof rootReducer>;

const preloadedState: Partial<RootState> | undefined = loadState<RootState>();

export const store = createStore(
  rootReducer,
  preloadedState,
  applyMiddleware(errorMiddleware, persistMiddleware, debounceMiddleware, urlSyncMiddleware(history)),
);

export type AppDispatch = typeof store.dispatch;
