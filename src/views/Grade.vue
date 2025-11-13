<template>
  <div class="pa-8 text-center">
    <h1>🎓 โปรแกรมตัดเกรด</h1>

    <v-text-field
      v-model="score"
      label="กรอกคะแนน (0 - 100)"
      outlined
      type="text"
      class="mt-4"
    ></v-text-field>

    <v-btn color="primary" class="mt-3" @click="calculateGrade">
      คำนวณเกรด
    </v-btn>

    <div v-if="grade !== null" class="mt-5">
      <h2>เกรดของคุณคือ: <span :class="gradeColor">{{ grade }}</span></h2>
    </div>

    <v-snackbar v-model="showAlert" color="error" timeout="3000">
      {{ alertMessage }}
    </v-snackbar>
  </div>
</template>

<script>
export default {
  data() {
    return {
      score: '',
      grade: null,
      showAlert: false,
      alertMessage: ''
    }
  },
  computed: {
    gradeColor() {
      switch (this.grade) {
        case 'A': return 'text-success'
        case 'B': return 'text-info'
        case 'C': return 'text-warning'
        case 'D': return 'text-orange'
        case 'F': return 'text-error'
        default: return ''
      }
    }
  },
  methods: {
    calculateGrade() {
      // แปลงค่าที่กรอกเป็นตัวเลข
      const num = Number(this.score)

      // ตรวจว่ากรอกเป็นตัวเลขไหม
      if (isNaN(num)) {
        this.alertMessage = 'กรุณากรอกเป็นตัวเลขเท่านั้น'
        this.showAlert = true
        this.grade = null
        return
      }

      // ตรวจช่วงคะแนน
      if (num < 0 || num > 100) {
        this.alertMessage = 'กรุณากรอกคะแนนระหว่าง 0 - 100'
        this.showAlert = true
        this.grade = null
        return
      }

      // ตัดเกรดตามช่วง
      if (num >= 80) this.grade = 'A'
      else if (num >= 70) this.grade = 'B'
      else if (num >= 60) this.grade = 'C'
      else if (num >= 50) this.grade = 'D'
      else this.grade = 'F'
    }
  }
}
</script>

<style scoped>
.text-success { color: green; }
.text-info { color: dodgerblue; }
.text-warning { color: orange; }
.text-orange { color: #ff9800; }
.text-error { color: red; }
</style>
