import React from 'react';
import { useSelector } from 'react-redux';

export default function ItemList() {
  const items = useSelector(state => state.items);

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name} — ${item.price}
        </li>
      ))}
    </ul>
  );
}
