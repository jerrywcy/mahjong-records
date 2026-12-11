import { HydrateClient, trpc } from '@/trpc/server';
import { ClientGreeting } from './client-greeting';

export default async function Home() {
    void trpc.hello.prefetch({ text: 'jerrywcy' });

    return (
        <HydrateClient>
            <ClientGreeting />
        </HydrateClient>
    );
}
