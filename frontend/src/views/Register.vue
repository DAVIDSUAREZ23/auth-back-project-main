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
.page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #7b2ff7, #f107a3);
  color: white;
  font-family: 'Poppins', sans-serif;
}

h1 {
  margin-bottom: 20px;
  font-size: 2rem;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
}

form {
  background: white;
  color: #333;
  display: flex;
  flex-direction: column;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  width: 320px;
  gap: 15px;
}

input {
  padding: 10px 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #7b2ff7;
  box-shadow: 0 0 5px rgba(123, 47, 247, 0.5);
}

button {
  background: linear-gradient(90deg, #7b2ff7, #f107a3);
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(241, 7, 163, 0.5);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
