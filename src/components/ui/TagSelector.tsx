'use client';

import { useState, useEffect } from 'react';
import { Tag as TagComponent } from './Tag';
import { Tag } from '@/lib/tags-service';
import { useTagsStore } from '@/store/tagsStore';
import { Plus, X } from 'lucide-react';
import { text, cn } from '@/lib/theme';
import { Button } from './Button';

interface TagSelectorProps {
  entityType: 'transaction' | 'wallet' | 'activity' | 'receipt' | 'investment';
  entityId: string;
  selectedTagIds: string[];
  onTagsChange: (tagIds: string[]) => void;
  className?: string;
}

export const TagSelector: React.FC<TagSelectorProps> = ({
  entityType,
  entityId,
  selectedTagIds,
  onTagsChange,
  className,
}) => {
  const { tags, fetchTags, addTagToEntity, removeTagFromEntity } = useTagsStore();
  const [isOpen, setIsOpen] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#f97316');

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  const selectedTags = tags.filter((tag) => selectedTagIds.includes(tag.id));
  const availableTags = tags.filter((tag) => !selectedTagIds.includes(tag.id));

  const handleAddTag = async (tagId: string) => {
    await addTagToEntity(entityType, entityId, tagId);
    onTagsChange([...selectedTagIds, tagId]);
  };

  const handleRemoveTag = async (tagId: string) => {
    await removeTagFromEntity(entityType, entityId, tagId);
    onTagsChange(selectedTagIds.filter((id) => id !== tagId));
  };

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;

    const { createTag } = useTagsStore.getState();
    await createTag({
      name: newTagName.trim(),
      color: newTagColor,
    });
    
    // Refresh tags and add the newly created tag
    await fetchTags();
    const createdTag = tags.find(t => t.name === newTagName.trim());
    if (createdTag) {
      await handleAddTag(createdTag.id);
      setNewTagName('');
      setIsOpen(false);
    }
  };

  const presetColors = [
    '#f97316', '#3b82f6', '#10b981', '#ef4444',
    '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4',
  ];

  return (
    <div className={cn('relative', className)}>
      <div className="flex flex-wrap gap-2">
        {selectedTags.map((tag) => (
          <TagComponent
            key={tag.id}
            tag={tag}
            onRemove={() => handleRemoveTag(tag.id)}
            size="sm"
          />
        ))}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-dashed',
            'border-gray-300 dark:border-gray-600',
            'text-gray-600 dark:text-gray-400',
            'hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'
          )}
        >
          <Plus className="w-3 h-3" />
          Add Tag
        </button>
      </div>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-2 w-64 rounded-lg shadow-lg border',
            'bg-white dark:bg-gray-800',
            'border-gray-200 dark:border-gray-700',
            'p-4 space-y-3'
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className={cn('text-sm font-semibold', text.primary)}>Add Tags</h4>
            <button
              onClick={() => setIsOpen(false)}
              className={cn('p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {availableTags.length > 0 && (
            <div>
              <p className={cn('text-xs font-medium mb-2', text.secondary)}>Available Tags</p>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => handleAddTag(tag.id)}
                    className="cursor-pointer"
                  >
                    <TagComponent tag={tag} size="sm" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
            <p className={cn('text-xs font-medium mb-2', text.secondary)}>Create New Tag</p>
            <div className="space-y-2">
              <input
                type="text"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="Tag name"
                className={cn(
                  'w-full px-2 py-1.5 text-sm rounded border',
                  'bg-white dark:bg-gray-700',
                  'border-gray-300 dark:border-gray-600',
                  text.primary
                )}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCreateTag();
                  }
                }}
              />
              <div>
                <p className={cn('text-xs mb-1', text.secondary)}>Color</p>
                <div className="flex gap-2">
                  {presetColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewTagColor(color)}
                      className={cn(
                        'w-6 h-6 rounded border-2 transition-all',
                        newTagColor === color ? 'border-gray-900 dark:border-white scale-110' : 'border-gray-300 dark:border-gray-600'
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <Button
                variant="primary"
                onClick={handleCreateTag}
                disabled={!newTagName.trim()}
                className="w-full text-xs py-1.5"
              >
                Create & Add
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


