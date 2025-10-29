import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { type Item, type ItemFormData } from '../../../types';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { ItemList } from './ItemList';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import { ItemForm } from './ItemForm';

export const ItemManagement: React.FC = () => {
  const [items, setItems] = useLocalStorage<Item[]>('savvytech-items', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const openModalForCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openModalForEdit = useCallback((item: Item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
      setItems(prevItems => prevItems.filter(item => item.id !== id));
    }
  }, [setItems]);

  const handleFormSubmit = (data: ItemFormData) => {
    if (editingItem) {
      setItems(prevItems =>
        prevItems.map(item =>
          item.id === editingItem.id ? { ...item, ...data } : item
        )
      );
    } else {
      const newItem: Item = {
        id: uuidv4(),
        ...data,
        createdAt: Date.now(),
      };
      setItems(prevItems => [...prevItems, newItem]);
    }
    closeModal();
  };

  return (
    <div className="max-w-4xl w-full mx-auto p-4 md:p-8">
      <header className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-lg mb-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
          SavvyTech <span className="text-primary-600">List Manager</span>
        </h1>
        <Button variant="primary" onClick={openModalForCreate} size="lg">
          Create New Item
        </Button>
      </header>

      <main>
        <ItemList
          items={items}
          onEdit={openModalForEdit}
          onDelete={handleDelete}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? 'Edit Item' : 'Create New Item'}
      >
        <ItemForm
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          defaultValues={editingItem}
        />
      </Modal>
    </div>
  );
};