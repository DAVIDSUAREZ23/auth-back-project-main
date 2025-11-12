# Ejecuta el proyecto:
- npm i
- npx prisma db push --force-reset
- npx prisma db push
- npm run dev

/**
   * ENDPOINT 1: REGISTRO
   * POST http://localhost:3002/api/v1/auth/sign-up
   * Payload esperado:
   * {
   *   "fullname": "Manuel Alejandro Hurtado Gonzalez",
   *   "email": "loliconerouke@gmail.com",
   *   "current_password": "frameworks32"
   * }
   */

  /**
   * ENDPOINT 2: VERIFICACIÓN DE EMAIL
   * POST http://localhost:3002/api/v1/auth/verify-email
   * Payload esperado:
   * {
   *   "email": "loliconerouke@gmail.com",
   *   "verificationCode": "491508"
   * }
   */

  /**
   * ENDPOINT 3: INICIO DE SESIÓN
   * POST http://localhost:3002/api/v1/auth/signin
   * Payload esperado:
   * {
   *   "email": "loliconerouke@gmail.com",
   *   "password": "frameworks32"
   * }
   */
