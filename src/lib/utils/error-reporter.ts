export function reportError(error: unknown) {
	fetch('/api/client-logs', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			message: error instanceof Error ? error.message : String(error),
			stack: error instanceof Error ? error.stack : undefined,
			url: window.location.href,
			timestamp: new Date().toISOString()
		}),
		keepalive: true
	}).catch(() => {});
}
