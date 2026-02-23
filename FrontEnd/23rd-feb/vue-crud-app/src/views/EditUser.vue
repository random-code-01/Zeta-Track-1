<template>
  <h2>Edit User</h2>

  <input v-model="name" />
  <input v-model="email" />
  <input type="radio" name="gender" v-model="gender" value="Male">Male <br>
  <input type="radio" name="gender" v-model="gender" value="Female">Female <br>
  <input type="checkbox" name="skills" id="C" v-model="skills" value="C">C <br>
  <input type="checkbox" name="skills" id="Cpp" v-model="skills" value="Cpp">Cpp<br>
  <input type="checkbox" name="skills" id="Python" v-model="skills" value="Python">Python<br>
  <button @click="updateUser">Update</button>
</template>

<script>
import api from '../services/api'

export default {
  data() {
    return {
      name: '',
      email: '',
      gender: '',
      skills: []
    }
  },
  mounted() {
    const id = this.$route.params.id
    api.getUser(id).then(res => {
      this.name = res.data.name
      this.email = res.data.email
      this.gender = res.data.gender
      this.skills = res.data.skills
    })
  },
  methods: {
    updateUser() {
      const id = this.$route.params.id
      api.updateUser(id, {
        name: this.name,
        email: this.email,
        gender: this.gender,
        skills : this.skills
      }).then(() => {
        this.$router.push('/users')
      })
    }
  }
}
</script>