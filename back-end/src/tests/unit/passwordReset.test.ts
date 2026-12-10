import * as bcrypt from 'bcrypt-ts';
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import { passwordResetService } from '../../services/passwordReset.service.js';
import { userRepository } from '../../repositories/user.repository.js';
import { passwordResetTokenRepository } from '../../repositories/passwordResetToken.repository.js';
import { resendEmailService } from '../../services/email/resendEmail.service.js';
import { hashResetToken } from '../../shared/utils/passwordResetToken.js';
import { passwordResetUrl } from '../../shared/utils/passwordResetUrl.js';

vi.mock('../../repositories/user.repository.js', () => ({
  userRepository: { findByEmail: vi.fn() },
}));
vi.mock('../../repositories/passwordResetToken.repository.js', () => ({
  passwordResetTokenRepository: { replaceActiveToken: vi.fn(), consumeAndUpdatePassword: vi.fn() },
}));
vi.mock('../../services/email/resendEmail.service.js', () => ({
  resendEmailService: { sendPasswordResetEmail: vi.fn() },
}));
const user = {
  id: 'local-user',
  name: 'Local',
  email: 'local@example.invalid',
  password: 'existing-hash',
  provider: 'LOCAL',
  deletedAt: null,
};
beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv('FRONTEND_URL', 'http://localhost:5173');
  vi.mocked(userRepository.findByEmail).mockResolvedValue(
    user as Awaited<ReturnType<typeof userRepository.findByEmail>>,
  );
  vi.mocked(passwordResetTokenRepository.replaceActiveToken).mockResolvedValue(true);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it('envia link na origem configurada e armazena somente o hash com validade de 30 minutos', async () => {
  const start = Date.now();
  await passwordResetService.requestPasswordReset(user.email);
  const email = vi.mocked(resendEmailService.sendPasswordResetEmail).mock.calls[0]![0];
  const url = new URL(email.resetUrl);
  expect(url.origin).toBe('http://localhost:5173');
  expect(url.pathname).toBe('/reset-password');
  const token = url.searchParams.get('token')!;
  expect(token.length).toBeGreaterThanOrEqual(32);
  const saved = vi.mocked(passwordResetTokenRepository.replaceActiveToken).mock.calls[0]![0];
  expect(saved.tokenHash).toBe(hashResetToken(token));
  expect(saved.tokenHash).not.toBe(token);
  expect(saved.expiresAt.getTime()).toBeGreaterThanOrEqual(start + 30 * 60_000);
  expect(saved.expiresAt.getTime()).toBeLessThanOrEqual(Date.now() + 30 * 60_000);
});
it.each([
  null,
  { ...user, provider: 'GOOGLE', password: null },
  { ...user, deletedAt: new Date() },
])('não emite token para conta inelegível', async (account) => {
  vi.mocked(userRepository.findByEmail).mockResolvedValue(
    account as Awaited<ReturnType<typeof userRepository.findByEmail>>,
  );
  await expect(passwordResetService.requestPasswordReset(user.email)).resolves.toBeUndefined();
  expect(passwordResetTokenRepository.replaceActiveToken).not.toHaveBeenCalled();
  expect(resendEmailService.sendPasswordResetEmail).not.toHaveBeenCalled();
});
it.each([
  'invalid',
  'https://site.example/path',
  'javascript:alert(1)',
  'https://user:password@site.example',
  'https://site.example/?token=secret',
])('rejeita configuração inválida antes de invalidar tokens', async (origin) => {
  vi.stubEnv('FRONTEND_URL', origin);
  await expect(passwordResetService.requestPasswordReset(user.email)).rejects.toThrow(
    'PASSWORD_RESET_FRONTEND_URL_INVALID',
  );
  expect(passwordResetTokenRepository.replaceActiveToken).not.toHaveBeenCalled();
});
it('não permite fallback local/HTTP em produção', () => {
  vi.stubEnv('NODE_ENV', 'production');
  vi.stubEnv('FRONTEND_URL', undefined);
  expect(() => passwordResetUrl('token')).toThrow('PASSWORD_RESET_FRONTEND_URL_INVALID');
  vi.stubEnv('FRONTEND_URL', 'http://site.example');
  expect(() => passwordResetUrl('token')).toThrow();
});
it('mantém resposta genérica e log seguro se o SDK rejeitar envio', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.mocked(resendEmailService.sendPasswordResetEmail).mockRejectedValue(
    new Error('secret-provider-payload'),
  );
  await expect(passwordResetService.requestPasswordReset(user.email)).resolves.toBeUndefined();
  expect(log.mock.calls).toEqual([['[PASSWORD_RESET_EMAIL_FAILED]']]);
});
it('entrega hash bcrypt seguro ao consumo atômico e preserva resultado de token inválido', async () => {
  vi.mocked(passwordResetTokenRepository.consumeAndUpdatePassword)
    .mockResolvedValueOnce(true)
    .mockResolvedValueOnce(false);
  expect(await passwordResetService.resetPassword('raw-token', 'NovaSenha123!')).toBe('ok');
  const [hash, password] = vi.mocked(passwordResetTokenRepository.consumeAndUpdatePassword).mock
    .calls[0]!;
  expect(hash).toBe(hashResetToken('raw-token'));
  expect(await bcrypt.compare('NovaSenha123!', password)).toBe(true);
  expect(await bcrypt.compare('SenhaAntiga123!', password)).toBe(false);
  expect(await passwordResetService.resetPassword('used-token', 'NovaSenha123!')).toBe(
    'invalid_token',
  );
});
