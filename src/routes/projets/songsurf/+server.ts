import { redirect } from '@sveltejs/kit';

// Ancienne page de démo : tout est sous la page Infra (PF-42)
export const GET = () => redirect(301, '/projets/infra#songsurf');
