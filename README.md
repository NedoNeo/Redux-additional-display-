# React Redux Product Addition & Display

A simple React + Redux application that allows adding products through a form and displaying them in a list. The focus is solely on adding and viewing items.

## Features

- **Add Products** — Fill in the product name and price, then click "Add Product" to add it to the list.
- **Display Products** — All added products are shown in a list below the form.
- **State Management with Redux** — Products are stored globally in Redux store.

## Tech Stack

- **React** — For building UI components
- **Redux** — For global state management
- **React Redux Hooks** (`useSelector`, `useDispatch`) — To access state and dispatch actions

## How It Works

1. **AddItemForm Component**
   - Allows the user to enter `name` and `price` of a product.
   - On submit, dispatches an action to add the product to the Redux store.

2. **ItemList Component**
   - Uses `useSelector` to get the current list of products from the store.
   - Automatically updates when new products are added.

3. **Redux Store**
   ```js
   {
     items: [] // array of product objects {id, name, price}
   }
