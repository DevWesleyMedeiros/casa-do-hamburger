import { prisma } from '../db.js';

export const userRepository = {
  // findSessionUSer - busca o usuário pelo id, retornando apenas os campos necessários para a sessão (id, admin e deletedAt)
  findSessionUser: (id: string) =>
    prisma.user.findUnique({
      where: { id },
      select: { id: true, admin: true, deletedAt: true },
    }),

  // findByEmail - busca o usuário pelo email, retornando todos os campos do usuário
  findByEmail: async (email: string) => {
    return await prisma.user.findUnique({
      where: { email: email },
    });
  },

  // findById - busca o usuário pelo id, retornando todos os campos do usuário
  findById: async (id: string) => {
    return await prisma.user.findUnique({
      where: { id },
    });
  },
  // create - cria um usuário novo com os dados fornecidos, definindo o provider como 'LOCAL'.
  create: async (data: { name: string; email: string; password: string; cep: string }) => {
    return await prisma.user.create({
      data: {
        ...data,
        provider: 'LOCAL',
      },
    });
  },

  // marca o email do usuário como verificado, atualizando o campo emailVerified para true e emailVerifiedAt para a data atual, quando o usuário confirma o email via link de verificação.
  async markEmailAsVerified(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
  },

  // atualiza a senha do usuário, criptografando a nova senha antes de salvar no banco de dados.
  async updatePasswordHash(userId: string, password: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { password },
    });
  },

  // parte no repositório resposável por criar um usuário com informações do Google
  // encontrar um usuário do Google pelo uid do Firebase
  async findByFirebaseUid(firebaseUid: string) {
    return prisma.user.findUnique({
      where: { firebaseUid },
    });
  },

  // RF-53: cria usuário novo vindo do Google — provider=GOOGLE, password=null (usa a senha da própria conta Google).
  // name/email/emailVerified vêm do Firebase ID Token já verificado (nunca do corpo cru da requisição - ver googleAuth.service.ts
  async createFromGoogle(data: {
    name: string;
    email: string;
    firebaseUid: string;
    emailVerified: boolean;
  }) {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        firebaseUid: data.firebaseUid,
        emailVerified: data.emailVerified,
        emailVerifiedAt: data.emailVerified ? new Date() : null,
        provider: 'GOOGLE',
        // password fica null (RN-AUTH-10) — cep também não existe para contas Google; ver nota no README sobre esse campo.
        cep: '',
      },
    });
  },

  // RF-54 + RN-AUTH-11: vincula uma conta LOCAL existente a uma identidade Google, SEM criar usuário novo. Só deve ser chamado depois que service já confirmou email_verified=true (o gate de segurança fica no service, não aqui — este método só persiste).
  /**
   * @description vincula uma conta LOCAL existente a uma identidade Google, SEM criar usuário novo.
   * @param userId id do usuário
   * @param firebaseUid uid do firebase (extraído do Firebase ID Token)
   * @returns usuário atualizado
   */
  async linkGoogleIdentity(userId: string, firebaseUid: string) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        firebaseUid,
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
  },

  /**
   * @description função que atualiza o avatar do usuário
   * @param userId id do usuário
   * @param data objeto com os dados atualização do avatar
   * @returns usuário atualizado
   */
  async updateAvatar(
    userId: string,
    data: {
      avatarUrl: string;
      avatarKey: string;
    },
  ) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        avatarUrl: data.avatarUrl,
        avatarKey: data.avatarKey,
      },
    });
  },
  /**
   * @description Sincroniza o avatar vindo do Google (RN-AVATAR-01).
   * Só deve ser chamado se o usuário NÃO tiver avatar próprio (avatarKey null);
   * regra aplicada no service.
   * @param userId id do usuário
   * @param avatarUrl URL já validada da foto do Google
   * @returns usuário atualizado
   */
  async updateGoogleAvatar(userId: string, avatarUrl: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { avatarUrl },
    });
  },
};
