import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../services/api';
import { SectionDefinition } from '../types';

export interface Entity {
  id: string;
  name: string;
  type: string;
  uuid: string;
  form_schema: SectionDefinition[];
  created_at: string;
  updated_at: string;
}

interface EntityResponse {
  data: Entity;
}

interface EntitiesResponse {
  data: Entity[];
}

interface CreateEntityData {
  id: string;
  name: string;
  type: string;
  form_schema?: SectionDefinition[];
}

interface UpdateEntityData {
  id: string;
  name?: string;
  type?: string;
  form_schema?: SectionDefinition[];
}

// GET /api/entities
export function useEntities() {
  return useQuery({
    queryKey: ['entities'],
    queryFn: async () => {
      const response = await apiClient.get<EntitiesResponse>('/entities');
      return response.data.data;
    },
  });
}

// GET /api/entities/:id
export function useEntity(id: string) {
  return useQuery({
    queryKey: ['entities', id],
    queryFn: async () => {
      const response = await apiClient.get<EntityResponse>(`/entities/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
}

// POST /api/entities
export function useCreateEntity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateEntityData) => {
      const response = await apiClient.post<EntityResponse>('/entities', data);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entities'] });
    },
  });
}

// PUT /api/entities/:id
export function useUpdateEntity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: UpdateEntityData) => {
      const response = await apiClient.put<EntityResponse>(`/entities/${id}`, data);
      return response.data.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['entities'] });
      queryClient.invalidateQueries({ queryKey: ['entities', variables.id] });
    },
  });
}

// DELETE /api/entities/:id
export function useDeleteEntity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/entities/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entities'] });
    },
  });
}
