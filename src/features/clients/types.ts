export type ClientStatus = 'lead' | 'active' | 'inactive'

export type Client = {
    id: string,
    name: string,
    email: string,
    company: string,
    status: ClientStatus,
    createdAt: string,
}

