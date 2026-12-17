/** Resolve a origem configurada antes de invalidar qualquer token anterior. */
export function passwordResetUrl(rawToken: string): string {
  try {
    const configured =
      process.env['FRONTEND_URL'] ??
      (process.env['NODE_ENV'] === 'production' ? '' : 'http://localhost:5173');
    const origin = new URL(configured);
    if (
      !['http:', 'https:'].includes(origin.protocol) ||
      origin.username ||
      origin.password ||
      origin.pathname !== '/' ||
      origin.search ||
      origin.hash ||
      (process.env['NODE_ENV'] === 'production' && origin.protocol !== 'https:')
    )
      throw new Error();
    const link = new URL('/reset-password', origin);
    link.searchParams.set('token', rawToken);
    return link.toString();
  } catch {
    throw new Error('PASSWORD_RESET_FRONTEND_URL_INVALID');
  }
}
