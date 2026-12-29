import type { HomeClient } from "@/content/home";

/** Infinite logo strip. The second copy is visual only, so the loop stays seamless. */
export function ClientMarquee({ clients }: { clients: HomeClient[] }) {
  return (
    <div className="of-trust-marquee">
      <ul className="of-trust-track">
        {clients.map((client) => (
          <li key={client.name}>
            <ClientMark client={client} />
          </li>
        ))}
        {clients.map((client) => (
          <li key={`${client.name}-loop`} aria-hidden="true">
            <ClientMark client={client} decorative />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClientMark({ client, decorative = false }: { client: HomeClient; decorative?: boolean }) {
  if (!client.logo) return <span>{client.name}</span>;
  return <img src={client.logo} alt={decorative ? "" : client.name} />;
}
