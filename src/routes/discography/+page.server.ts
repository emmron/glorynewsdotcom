import type { PageServerLoad } from './$types';
import { projects, singles } from '$lib/data/discography';

export const load: PageServerLoad = async () => ({ projects, singles });
