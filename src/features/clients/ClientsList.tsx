import ClientsListItem from './ClientListItem'
import type {Client} from './types'

type ClientListProps = {
    clients: Client[]
}

function ClientsList({clients}: ClientListProps) {

    return (
        <section>
            <h2>Clients</h2>
            <ul>
                {
                    clients.map( (client) => (
                        <ClientsListItem key={client.id} client={client}/>
                    ) )
                }
            </ul>
        </section>
    )
}

export default ClientsList