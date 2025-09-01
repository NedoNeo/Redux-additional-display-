import { ADD_ITEM } from './actions';


const initialState = {
  items: []  // массив объектов товаров
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM:
      return {
        ...state,
        items: [...state.items, { ...action.payload, id: Date.now() }]
      };
    default:
      return state;
  }
}