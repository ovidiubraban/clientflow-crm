import ClientsListItem from './ClientListItem'
import type {Client} from './types'

type ClientListProps = {
    clients: Client[]
}

function ClientsList({clients}: ClientListProps) {

    return (
        <section className='client-list'>
            <h2 className='client-list__title'>Clients</h2>
            <ul className='client-list__items'>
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