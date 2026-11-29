import { authService } from '$lib/api/auth-service';
import type { UserInfo } from '$lib/types/user';
import type { LayoutLoad } from './$types';

export const ssr = false;
export const prerender = false;

export const load: LayoutLoad = async ({ depends }) => {
	depends('app:user');

	try {
		const res = await authService.me();
		if (res) return { user: res };
	} catch {}
	return { user: null as UserInfo | null };
};
