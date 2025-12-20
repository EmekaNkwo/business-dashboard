import { create } from 'zustand';
import { Tag } from '@/lib/tags-service';

interface TagsState {
  tags: Tag[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchTags: () => Promise<void>;
  fetchTagsForEntity: (entityType: string, entityId: string) => Promise<Tag[]>;
  createTag: (tag: Omit<Tag, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTag: (id: string, updates: Partial<Tag>) => Promise<void>;
  deleteTag: (id: string) => Promise<void>;
  addTagToEntity: (entityType: string, entityId: string, tagId: string) => Promise<void>;
  removeTagFromEntity: (entityType: string, entityId: string, tagId: string) => Promise<void>;
}

export const useTagsStore = create<TagsState>((set, get) => ({
  tags: [],
  loading: false,
  error: null,

  fetchTags: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/tags');
      if (!response.ok) throw new Error('Failed to fetch tags');
      const data = await response.json();
      set({ tags: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchTagsForEntity: async (entityType, entityId) => {
    try {
      const response = await fetch(`/api/tags?entityType=${entityType}&entityId=${entityId}`);
      if (!response.ok) throw new Error('Failed to fetch entity tags');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching entity tags:', error);
      return [];
    }
  },

  createTag: async (tag) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tag),
      });

      if (!response.ok) throw new Error('Failed to create tag');
      await get().fetchTags();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateTag: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/tags', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update tag');
      await get().fetchTags();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  deleteTag: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/tags?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete tag');
      await get().fetchTags();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  addTagToEntity: async (entityType, entityId, tagId) => {
    try {
      const response = await fetch('/api/tags/entities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entityType, entityId, tagId }),
      });

      if (!response.ok) throw new Error('Failed to add tag to entity');
    } catch (error) {
      console.error('Error adding tag to entity:', error);
    }
  },

  removeTagFromEntity: async (entityType, entityId, tagId) => {
    try {
      const response = await fetch(`/api/tags/entities?entityType=${entityType}&entityId=${entityId}&tagId=${tagId}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to remove tag from entity');
    } catch (error) {
      console.error('Error removing tag from entity:', error);
    }
  },
}));


