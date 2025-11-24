import { nanoid } from 'nanoid';
import { ADD_SERVICE, UPDATE_SERVICE, DELETE_SERVICE } from '../actions';
import type { ServiceModel } from '../../models';
import type { ServiceActionTypes } from '../actions';

export interface ServicesState {
  items: ServiceModel[]
}

const initialState: ServicesState = {
  items: [
    {id: nanoid(), name: 'Замена стекла', price: 21000},
    {id: nanoid(), name: 'Замена дисплея', price: 25000},
    {id: nanoid(), name: 'Замена аккумулятора', price: 4000},
    {id: nanoid(), name: 'Замена микрофона', price: 2500}
  ]
}

export const servicesReducer = (state: ServicesState = initialState, action: ServiceActionTypes): ServicesState => {      
  switch (action.type) {
    case ADD_SERVICE: {
      const { id, name, price } = action.payload; 
      return {
        ...state,
        items: [...state.items, {id, name, price: Number(price)}]
      };
    }      
    case UPDATE_SERVICE: {
      const { id, name, price } = action.payload;
      return {
        ...state,
        items: state.items.map(item => item.id === id ? { ...item, name, price: Number(price) } : item)
      };
    }      
    case DELETE_SERVICE: {
      const { id } = action.payload;
      return {
        ...state,
        items: state.items.filter(service => service.id !== id)
      };
    }  
    default:
      return state;
  }
}
