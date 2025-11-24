import type { Middleware } from 'redux';
import { saveState } from '../../utils/localStorage';
import type { RootState } from '..';

export const persistMiddleware: Middleware<object, RootState> = 
  ({ getState }) => 
  (next) => 
  (action) => {
    const result = next(action);
    saveState(getState()); 
    return result;
};
