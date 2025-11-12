<template>
  <div class="page">
    <h1>Verificar correo electrónico</h1>
    <form @submit.prevent="handleVerify">
      <input v-model="email" type="email" placeholder="Correo electrónico" required />
      <input v-model="verificationCode" placeholder="Código de verificación" required />
      <button type="submit" :disabled="loading">Verificar</button>
    </form>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'VerifyEmail',
  data() {
    return {
      email: '',
      verificationCode: '',
    }
  },
  computed: {
    ...mapState('auth', ['loading']),
  },
  methods: {
    ...mapActions('auth', ['verifyEmail']),
    handleVerify() {
      this.verifyEmail({
        email: this.email,
        verificationCode: this.verificationCode,
      })
    },
  },
}
</script>
