<template>
  <h2>Add User</h2>

  <input v-model="name" placeholder="Name" /><br>
  <input v-model="email" placeholder="Email" /><br>
  <input type="radio" name="gender" v-model="gender" id="male" value="Male">Male <br>
  <input type="radio" name="gender" v-model="gender" id="female" value="Female">Female <br>
  <input type="checkbox" name="skills" id="C" v-model="skills" value="C">C <br>
  <input type="checkbox" name="skills" id="Cpp" v-model="skills" value="Cpp">Cpp<br>
  <input type="checkbox" name="skills" id="Python" v-model="skills" value="Python">Python<br>
  <button @click="saveUser">Save</button>
</template>x  

<script>
import { vModelRadio } from 'vue';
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
  methods: {
    saveUser() {
      api.addUser({
        name: this.name,
        email: this.email,
        gender: this.gender,
        skills: this.skills
      }).then(() => {
        this.$router.push('/users')
      })
    }
  }
}
</script>
