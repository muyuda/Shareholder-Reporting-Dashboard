import { SectionDefinition } from '../types';
import { COMPANY_SCHEMAS } from '../constants';

export interface Entity {
  id: string;
  name: string;
  type: string;
  uuid: string;
  form_schema: SectionDefinition[];
  created_at: string;
  updated_at: string;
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

const mockEntities: Entity[] = COMPANY_SCHEMAS.map(company => ({
  id: company.id,
  name: company.name,
  type: company.description,
  uuid: `mock-uuid-${company.id}`,
  form_schema: company.sections,
  created_at: new Date('2026-01-01').toISOString(),
  updated_at: new Date('2026-01-01').toISOString(),
}));

// GET /api/entities
export function useEntities() {
  return {
    data: mockEntities,
    isLoading: false,
    error: null,
  };
}

// GET /api/entities/:id
export function useEntity(id: string) {
  const entity = mockEntities.find(e => e.id === id);
  return {
    data: entity,
    isLoading: false,
    error: null,
  };
}

// POST /api/entities
export function useCreateEntity() {
  return {
    mutateAsync: async (data: CreateEntityData) => {
      return data;
    },
    isLoading: false,
  };
}

// PUT /api/entities/:id
export function useUpdateEntity() {
  return {
    mutateAsync: async (data: UpdateEntityData) => {
      return data;
    },
    isLoading: false,
  };
}

// DELETE /api/entities/:id
export function useDeleteEntity() {
  return {
    mutateAsync: async (_id: string) => {
      return;
    },
    isLoading: false,
  };
}
