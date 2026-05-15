import type { Client } from "./types";

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Andrei Popescu',
    email: 'andrei@example.com',
    company: 'Nova Studio',
    status: 'lead',
    createdAt: '2026-01-10',
  },
  {
    id: 'client-2',
    name: 'Maria Ionescu',
    email: 'maria@example.com',
    company: 'Bright Labs',
    status: 'active',
    createdAt: '2026-01-12',
  },
]