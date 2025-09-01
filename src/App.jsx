import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AddItemForm from './components/AddItemForm';
import ItemList from './components/ItemList';

export default function App() {
  return (
    <Provider store={store}>
      <h1>Product List</h1>
      <AddItemForm />
      <ItemList />
    </Provider>
  );
}
