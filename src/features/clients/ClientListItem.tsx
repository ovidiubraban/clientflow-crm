import type {Client} from './types'

type ClientListItemProps = {
    client: Client
}

function ClientsListItem({client}: ClientListItemProps) {
    return (
        <li>
            <span>{client.id}</span> | 
            <span>{client.name}</span> | 
            <span>{client.createdAt}</span> | 
            <span>{client.company}</span> |
            <span>{client.email}</span> | 
            <span>{client.status}</span> | 
        </li>
    )
}

export default ClientsListItem