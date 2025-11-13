<template>
  <div class="my-5 container bg-white shadow-sm pa-8 rounded evolve-2 about text-center">
    <v-img
      lazy-src="../assets/guy.png"
      max-height="150"
      max-width="150"
      src="../assets/guy.png"
      class="rounded-circle mb-4"
      cover
    ></v-img>
    <h1>นาย อนุภัทร บับภาสังข์</h1>
    <h2>ชื่อเล่น : กาย</h2>
    <h3>Business Computer, Mahasarakham University</h3>
    
    <div class="section-container">
      <div class="info-section mt-6">
        <div class="section-title">
          <v-chip color="primary" label size="small" class="px-2 py-1">
            <v-icon start size="16">mdi-star</v-icon>
            งานอดิเรก
          </v-chip>
        </div>
        <v-row justify="center" class="mt-3" dense>
          <v-col cols="6" sm="3" v-for="(item, i) in hobbies" :key="i">
            <v-card class="info-card" flat>
              <div class="d-flex align-center pa-2">
                <v-icon size="20" color="primary" class="me-2">{{ item.icon }}</v-icon>
                <span class="text-body-2">{{ item.name }}</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>

      <div class="info-section mt-6">
        <div class="section-title">
          <v-chip color="success" label size="small" class="px-2 py-1">
            <v-icon start size="16">mdi-heart</v-icon>
            สิ่งที่ชอบ
          </v-chip>
        </div>
        <v-row justify="center" class="mt-3" dense>
          <v-col cols="6" sm="3" v-for="(item, i) in likes" :key="i">
            <v-card class="info-card" flat>
              <div class="d-flex align-center pa-2">
                <v-icon size="20" color="success" class="me-2">{{ item.icon }}</v-icon>
                <span class="text-body-2">{{ item.name }}</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>

      <div class="info-section mt-6">
        <div class="section-title">
          <v-chip color="error" label size="small" class="px-2 py-1">
            <v-icon start size="16">mdi-close-circle</v-icon>
            สิ่งที่ไม่ชอบ
          </v-chip>
        </div>
        <v-row justify="center" class="mt-3" dense>
          <v-col cols="6" sm="3" v-for="(item, i) in dislikes" :key="i">
            <v-card class="info-card" flat>
              <div class="d-flex align-center pa-2">
                <v-icon size="20" color="error" class="me-2">{{ item.icon }}</v-icon>
                <span class="text-body-2">{{ item.name }}</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>

      <div class="info-section mt-6">
        <div class="section-title">
          <v-chip color="warning" label size="small" class="px-2 py-1">
            <v-icon start size="16">mdi-lightning-bolt</v-icon>
            จุดแข็ง
          </v-chip>
        </div>
        <v-row justify="center" class="mt-3" dense>
          <v-col cols="6" sm="3" v-for="(item, i) in strengths" :key="i">
            <v-card class="info-card" flat>
              <div class="d-flex align-center pa-2">
                <v-icon size="20" color="warning" class="me-2">{{ item.icon }}</v-icon>
                <span class="text-body-2">{{ item.name }}</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>

      <div class="info-section mt-6">
        <div class="section-title">
          <v-chip color="info" label size="small" class="px-2 py-1">
            <v-icon start size="16">mdi-trophy</v-icon>
            ทีมกีฬาที่ชอบ
          </v-chip>
        </div>
        <v-row justify="center" class="mt-3">
          <v-col cols="12" sm="6" md="4">
            <v-card class="info-card" flat>
              <div class="d-flex align-center pa-4">
                <v-img
                  src="../assets/mancity.png"
                  height="40"
                  width="40"
                  contain
                  class="me-3"
                ></v-img>
                <span class="text-body-1">Manchester City</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>

<style scoped>

.about {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(to bottom, #f8f9fa, #CCCCFF);
  padding-top: 40px;
}

.v-img {
  margin-bottom: 16px;
}

h1 {
  margin: 8px 0 4px 0;
  color: #2c3e50;
}

h2 {
  margin-bottom: 10px;
  color: #666;
}

h3 {
  margin-bottom: 10px;
  color: #666;
}

.section-container {
  width: 100%;
  max-width: 800px;
}

.info-section {
  margin-bottom: 24px;
}

.section-title {
  text-align: left;
  margin-left: 12px;
  margin-bottom: 8px;
}

.info-card {
  background: white !important;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.info-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* ปรับสีเส้นขอบตามหมวดหมู่เมื่อ hover */
.info-section:nth-child(1) .info-card:hover { border-color: var(--v-primary-base); }
.info-section:nth-child(2) .info-card:hover { border-color: var(--v-success-base); }
.info-section:nth-child(3) .info-card:hover { border-color: var(--v-error-base); }
.info-section:nth-child(4) .info-card:hover { border-color: var(--v-warning-base); }
.info-section:nth-child(5) .info-card:hover { border-color: var(--v-info-base); }



</style>


<script>
 export default {
  data() {
    return {
      hobbies: [
        { name: 'เล่นกีฬา', icon: 'mdi-basketball' },
        { name: 'เล่นเกม', icon: 'mdi-gamepad-variant' }
      ],
      likes: [
        { name: 'ดูแข่งกีฬา', icon: 'mdi-gamepad-variant' },
        { name: 'ฟังเพลง', icon: 'mdi-music' }
      ],
      dislikes: [
        { name: 'หนังผี', icon: 'mdi-clock-alert' },
        { name: 'ความวุ่นวาย', icon: 'mdi-account-alert' }
      ],
      strengths: [
        { name: 'เป็นคนร่าเริง', icon: 'mdi-account-group' },
        { name: 'การเรียนรู้เร็ว', icon: 'mdi-brain' }
      ]
    }
  }
}
</script>