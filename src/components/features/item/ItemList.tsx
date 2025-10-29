import React from 'react';
import { type Item } from '../../../types';
import { ItemCard } from './ItemCard';

interface ItemListProps {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

export const ItemList: React.FC<ItemListProps> = ({ items, onEdit, onDelete }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-primary-50 rounded-xl border-2 border-dashed border-primary-200 text-primary-700">
        <h3 className="text-2xl font-semibold mb-2">Your list is empty!</h3>
        <p className="mt-1 text-lg text-primary-600">Get started by creating a new item.</p>
      </div>
    );
  }

  const sortedItems = [...items].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="space-y-4">
      {sortedItems.map(item => (
        <ItemCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};