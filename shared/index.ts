
// Shared code entry point
console.log('Shared input loaded');


/**
 * Centralized port configuration for all services.
 * All ports are set to the same value for consistency across the app.
 * Update here to change everywhere.
 */
export const PORT = 3000 as const;

export type ServiceName = 'client' | 'server' | 'shared';

export const ports: Record<ServiceName, number> = {
	client: PORT,
	server: PORT,
	shared: PORT,
};

/**
 * Get the port number for a given service.
 * @param service Service name ('client', 'server', 'shared')
 * @returns Port number
 */
export function getPort(service: ServiceName): number {
	return ports[service];
}
