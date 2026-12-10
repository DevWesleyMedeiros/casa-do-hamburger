import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
import { ForgotPassword } from './ForgotPassword';
import { ResetPassword } from './ResetPassword';
import { forgotPassword } from '../../shared/services/api/recovery/forgotPassword';
import { resetPassword } from '../../shared/services/api/recovery/resetPassword';
import { ApiError } from '../../shared/services/api/ApiExceptions';

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock('../../shared/services/api/recovery/forgotPassword', () => ({
  forgotPassword: { create: vi.fn() },
}));
vi.mock('../../shared/services/api/recovery/resetPassword', () => ({
  resetPassword: { reset: vi.fn() },
}));
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});
it('exibe resposta genérica no sucesso e erro de transporte sem afirmar envio', async () => {
  render(
    <MemoryRouter>
      <ForgotPassword />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'test@example.invalid' } });
  vi.mocked(forgotPassword.create).mockResolvedValue({ message: 'generic' });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar link de redefinição' }));
  await waitFor(() =>
    expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('Se o e-mail')),
  );
  vi.mocked(toast.success).mockClear();
  vi.mocked(forgotPassword.create).mockRejectedValue(new Error('OFFLINE'));
  fireEvent.click(screen.getByRole('button', { name: 'Enviar link de redefinição' }));
  await waitFor(() => expect(toast.error).toHaveBeenCalled());
  expect(toast.success).not.toHaveBeenCalled();
});
it('recusa URL sem token e oferece nova solicitação', () => {
  render(
    <MemoryRouter>
      <ResetPassword />
    </MemoryRouter>,
  );
  expect(screen.getByText('Link inválido')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Solicitar novo link/ })).toHaveAttribute(
    'href',
    '/forgot-password',
  );
});
it('lê token da URL, informa token inválido/reutilizado e navega somente após reset confirmado', async () => {
  render(
    <MemoryRouter initialEntries={['/reset-password?token=opaque-token']}>
      <Routes>
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/login" element={<h1>Login</h1>} />
      </Routes>
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Nova senha'), { target: { value: 'NovaSenha123!' } });
  fireEvent.change(screen.getByLabelText('Confirmar nova senha'), {
    target: { value: 'NovaSenha123!' },
  });
  vi.mocked(resetPassword.reset).mockRejectedValue(new ApiError(400, 'Token inválido'));
  fireEvent.click(screen.getByRole('button', { name: 'Redefinir senha' }));
  await screen.findByText(/Token expirado ou inválido/);
  expect(resetPassword.reset).toHaveBeenCalledWith({
    token: 'opaque-token',
    newPassword: 'NovaSenha123!',
  });
  expect(toast.success).not.toHaveBeenCalled();
  vi.mocked(resetPassword.reset).mockResolvedValue({ message: 'ok' });
  fireEvent.click(screen.getByRole('button', { name: 'Redefinir senha' }));
  await screen.findByRole('heading', { name: 'Login' });
  expect(toast.success).toHaveBeenCalledWith(expect.stringContaining('Senha redefinida'));
});
