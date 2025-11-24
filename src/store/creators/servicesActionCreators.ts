import { ADD_SERVICE, UPDATE_SERVICE, DELETE_SERVICE } from '../actions';
import type { ServiceActionTypes } from '../actions';

export const addService: (id: string, name: string, price: number) => ServiceActionTypes = (id, name, price) => {
  return {
    type: ADD_SERVICE,
    payload: {id, name, price}
  }
}

export const updateService: (id: string, name: string, price: number) => ServiceActionTypes = (id, name, price) => {
  return {
    type: UPDATE_SERVICE,
    payload: {id, name, price}
  }
}

export const deleteService: (id: string) => ServiceActionTypes = (id) => {
  return {
    type: DELETE_SERVICE,
    payload: {id}
  }
}
