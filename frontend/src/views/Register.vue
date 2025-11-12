<template>
  <div class="page">
    <h1>Registro de usuario</h1>
    <form @submit.prevent="handleRegister">
      <input v-model="fullname" placeholder="Nombre completo" required />
      <input v-model="email" type="email" placeholder="Correo electrónico" required />
      <input v-model="password" type="password" placeholder="Contraseña" required />
      <button type="submit" :disabled="loading">Registrarse</button>
    </form>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'Register',
  data() {
    return {
      fullname: '',
      email: '',
      password: '',
    }
  },
  computed: {
    ...mapState('auth', ['loading']),
  },
  methods: {
    ...mapActions('auth', ['register']),
    handleRegister() {
      this.register({
        fullname: this.fullname,
        email: this.email,
        current_password: this.password,
      })
    },
  },
}
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  width: 300px;
  margin: auto;
  gap: 10px;
}
button {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  border-radius: 8px;
}
</style>
