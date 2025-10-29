import React from 'react';
import { type Item } from '../../../types';
import { formatDate } from '../../../utils/formatDate';
import { IconButton } from '../../ui/IconButton';
import { Edit, Trash2 } from 'lucide-react';

interface ItemCardProps {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

export const ItemCard: React.FC<ItemCardProps> = React.memo(({ item, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-100">
      <div className="flex-1 min-w-0 mb-3 sm:mb-0">
        <p className="text-xs text-gray-500 mb-1.5">{formatDate(item.createdAt)}</p>
        <h3 className="text-xl font-semibold text-gray-900 truncate mb-1">{item.title}</h3>
        <p className="text-base text-gray-600 truncate">{item.subtitle}</p>
      </div>
      <div className="shrink-0 flex gap-2 ml-0 sm:ml-4 self-end sm:self-center">
        <IconButton onClick={() => onEdit(item)} aria-label={`Edit ${item.title}`} variant="primary" size="sm">
          <Edit size={20} />
        </IconButton>
        <IconButton variant="danger" onClick={() => onDelete(item.id)} aria-label={`Delete ${item.title}`} size="sm">
          <Trash2 size={20} />
        </IconButton>
      </div>
    </div>
  );
});

ItemCard.displayName = 'ItemCard';