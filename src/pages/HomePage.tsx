import Button from "../components/Button"
import ClientsList from "../features/clients/ClientsList"
import {mockClients} from "../features/clients/mockClients"

function HomePage() {
    
    function handleCreateClient() {
        alert('Create client clicked')
    }

    return (
        <main>
            <h1>ClientFlow CRM</h1>
            <p>Manage clients, leads, and business relationships.</p>

            <Button onClick={handleCreateClient}>Create client</Button>

            <ClientsList clients = {mockClients} />
        </main>
    )
}

export default HomePage