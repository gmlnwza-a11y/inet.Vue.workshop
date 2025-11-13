import Vue from 'vue'

// Export a default Vue instance so components importing with `import EventBus from '@/EventBus'`
// receive the actual bus object. Previous code exported a named export which made
// default imports undefined and caused calls like `EventBus.$emit(...)` to fail.
export default new Vue()