import React, { useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type Item, type ItemFormData, ItemSchema } from '../../../types';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';

interface ItemFormProps {
  onSubmit: SubmitHandler<ItemFormData>;
  onCancel: () => void;
  defaultValues?: Item | null;
}

export const ItemForm: React.FC<ItemFormProps> = ({ onSubmit, onCancel, defaultValues }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ItemFormData>({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      title: defaultValues?.title || '',
      subtitle: defaultValues?.subtitle || '',
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({ title: '', subtitle: '' });
    }
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Title"
        {...register('title')}
        error={errors.title?.message}
        autoFocus
      />
      <Input
        label="Subtitle"
        {...register('subtitle')}
        error={errors.subtitle?.message}
      />
      <div className="flex justify-end gap-3 pt-4 border-t mt-6">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting || (!!defaultValues && !isDirty)}
        >
          {isSubmitting ? 'Saving...' : (defaultValues ? 'Update Item' : 'Create Item')}
        </Button>
      </div>
    </form>
  );
};