// arquivo de configuração que trata da variável de ambiente com a chave token

/**
 * @description Retorna a chave secreta do JWT a partir da variável de ambiente JWT_SECRET.
 * @throws {Error} Se a variável de ambiente JWT_SECRET não estiver definida ou tiver menos de 32 bytes.
 * @returns {Uint8Array} A chave secreta do JWT como um array de bytes.
 **/

export const getJwtSecret = (): Uint8Array => {
  const jwtSecretEnv = process.env['JWT_SECRET'];
  if (!jwtSecretEnv || new TextEncoder().encode(jwtSecretEnv).length < 32) {
    throw new Error('JWT_SECRET deve conter ao menos 32 bytes');
  }
  const jwtSecret = new TextEncoder().encode(jwtSecretEnv);
  return jwtSecret;
  // valor do tipo Unit8Array, ou seja, um array de bytes, que é o formato esperado pelo algoritmo HS256 do JWT.
  // Ex.: de retorno: Uint8Array(32) [ 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 48, 49, 50, 51 ]
};
