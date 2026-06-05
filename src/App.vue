<!-- 结构 -->
<template>
    <div class="flex flex-col min-h-screen bg-yellow-200">
        <div class="flex flex-row">
            <div class="flex flex-col p-3 gap-6 w-100">
                <div class="transition
duration-300
hover:scale-105 w-full h-80">
                    <Calender />
                </div>
                <div class="transition
duration-300
hover:scale-105 w-full h-60">
                    <Clock />
                </div>
                <div class="transition
duration-300
hover:scale-105 w-full h-40">
                    <Music />
                </div>
            </div>

            <div class="p-3 flex-1">
                <div class="rounded-lg w-full h-192">
                    <Todolist />
                </div>
            </div>
        </div>

        <div class="p-3">
            <div class="opacity-70">
                <Statusbar />
            </div>
        </div>

    </div>

</template>

<!-- TS -->
<script setup lang="ts">
import Calender from './components/Calender.vue'
import Clock from './components/Clock.vue'
import Music from './components/Music.vue'
import Statusbar from './components/Statusbar.vue'
import Todolist from './components/Todolist.vue'

</script>
