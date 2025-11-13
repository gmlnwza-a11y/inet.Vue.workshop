<template>
    <div>
        <h1>This is a login page</h1>
        <h1>{{ name }}</h1>
        <testprops :name="name" />
        <v-btn color="primary" @click="callAlert()">Click Me!</v-btn>
        <v-btn color="success" @click="show = !show">Toggle Card Image</v-btn>
        <div v-if="show">
            <cardimg />
        </div>
        <!-- <h1 v-for="(item, index) in items" :key="index">{
        { item.message }}
        </h1> -->
        <v-row>
            <v-col cols="3" v-for="(item, index) in items" :key="index">
        <div>
                <v-card width="350">
                <v-img
                :src="item.imglink"></v-img> 
                <v-card-title primary-title>
                    {{ item.message }} 
                </v-card-title>
                <v-card-actions>
                    <v-btn color="primary" @click="callAlertParam(item.message)">Greet</v-btn>
                </v-card-actions>
            </v-card>
        </div>
        </v-col>
        <v-col cols="12">
            <h1>{{ value1 }}</h1>
            <v-text-field
                name="value1"
                label="กรอกรายละเอียด"
                id="value1"
                v-model="value1"
            ></v-text-field>
            <v-btn color="primary" @click="setLocalStorage()">Set</v-btn>
            <v-btn color="primary" @click="removeLocalStorage()">Remove</v-btn>
        </v-col>
        </v-row>
    </div>
</template>

<script>
import EventBus from '@/EventBus'
import cardimg from '../components/Cardlmg.vue'
import testprops from '../components/TestProps.vue'
export default {
    components: {
        cardimg,
        testprops
    },
    data() {
        return {
            value1: '',
            name: 'Anuphat' ,
            show: false,
            items : [
                {message: 'Foo', imglink:require('../assets/30.jpg')},
                {message: 'Bar', imglink:require('../assets/30.jpg')},
                {message: 'Foo', imglink:require('../assets/30.jpg')},
                {message: 'Foo', imglink:require('../assets/30.jpg')}
            ]
        }
    },
    mounted() {
        EventBus.$on('CallAlertMain',this.callAlert)
    },
    methods: {
        callAlert() {
            alert('สวัสดีชาวโลก')
        },
        callAlertParam(name) {
            alert(`สวัสดีชาวโลก ${name}`)
        },
        setLocalStorage() {
            localStorage.setItem('User',this.value1)
            this.$cookies.set('User', this.value1, '60s')
        },
        removeLocalStorage() {
            localStorage.removeItem('User')
            this.$cookies.remove('User')
        }
    },
}
</script>

<style>

</style><style scoped>
</style>