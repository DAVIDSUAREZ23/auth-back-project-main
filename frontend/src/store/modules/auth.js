import { registerUser, verifyEmail, loginUser } from '../../services/authService'

export default {
  namespaced: true,

  state: () => ({
    user: null,
    loading: false,
    error: null,
  }),

  mutations: {
    setLoading(state, status) {
      state.loading = status
    },
    setError(state, message) {
      state.error = message
    },
    setUser(state, user) {
      state.user = user
    },
  },

  actions: {
    async register({ commit }, payload) {
      commit('setLoading', true)
      commit('setError', null)
      try {
        const res = await registerUser(payload)
        commit('setUser', res.data)
        alert('✅ Usuario registrado correctamente. Revisa tu correo para el código de verificación.')
      } catch (error) {
        commit('setError', error.response?.data?.message || 'Error en registro')
        alert('❌ Error en el registro')
      } finally {
        commit('setLoading', false)
      }
    },

    async verifyEmail({ commit }, payload) {
      commit('setLoading', true)
      commit('setError', null)
      try {
        const res = await verifyEmail(payload)
        alert('✅ Correo verificado correctamente. Ya puedes iniciar sesión.')
      } catch (error) {
        commit('setError', error.response?.data?.message || 'Error al verificar correo')
        alert('❌ Código inválido o expirado')
      } finally {
        commit('setLoading', false)
      }
    },

    async login({ commit }, payload) {
      commit('setLoading', true)
      commit('setError', null)
      try {
        const res = await loginUser(payload)
        commit('setUser', res.data)
        alert('✅ Inicio de sesión exitoso')
      } catch (error) {
        commit('setError', error.response?.data?.message || 'Error en login')
        alert('❌ Credenciales inválidas')
      } finally {
        commit('setLoading', false)
      }
    },
  },
}
