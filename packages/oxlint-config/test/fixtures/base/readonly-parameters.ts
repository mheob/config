export function format(date: Date, url: URL): string {
	return `${date.toISOString()} ${url.href}`;
}

export function first(names: string[]): string | undefined {
	return names[0];
}
