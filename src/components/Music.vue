<script setup lang="ts">
import { ref, computed } from 'vue';

// 定义歌曲类型
interface Song {
  id: number;
  title: string;
  artist: string;
  cover: string;
}

// 2. 模拟播放列表
const playlist: Song[] = [
  { id: 1, title: "午后咖啡", artist: "路人甲", cover: "https://picsum.photos/200?random=1" },
  { id: 2, title: "深夜电台", artist: "某艺人", cover: "https://picsum.photos/200?random=2" },
  { id: 3, title: "城市霓虹", artist: "乐队组合", cover: "https://picsum.photos/200?random=3" },
];

// 3. 状态管理
const currentIndex = ref(0);   // 当前播放第几首
const isPlaying = ref(false);  // 是否正在播放

// 计算属性：获取当前正在播放的歌曲对象
const currentSong = computed(() => playlist[currentIndex.value]);

// 控制逻辑
const togglePlay = () => {
  isPlaying.value = !isPlaying.value;
};

const nextSong = () => {
  currentIndex.value = (currentIndex.value + 1) % playlist.length;
  isPlaying.value = true; // 切换时自动开始播放
};

const prevSong = () => {
  // 处理索引为 0 时跳转到最后一首
  currentIndex.value = (currentIndex.value - 1 + playlist.length) % playlist.length;
  isPlaying.value = true;
};
</script>

<template>
  <div class="flex flex-col items-center justify-center p-6 bg-white rounded-2rem shadow-2xl w-80">
    
    <div class="relative group">
      <img 
        :src="currentSong.cover" 
        alt="cover"
        class="w-64 h-64 rounded-2xl object-cover shadow-lg transition-transform duration-500 group-hover:scale-105"
        :class="{ 'animate-pulse': isPlaying }"
      />
      <div v-if="isPlaying" class="absolute bottom-2 right-2 flex gap-1 items-end h-4">
        <div class="w-1 bg-green-400 animate-bounce_1s_infinite"></div>
        <div class="w-1 bg-green-400 animate-bounce_1.2s_infinite"></div>
        <div class="w-1 bg-green-400 animate-bounce_0.8s_infinite"></div>
      </div>
    </div>

    <div class="mt-6 text-center">
      <h2 class="text-xl font-bold text-gray-800 truncate w-64">{{ currentSong.title }}</h2>
      <p class="text-gray-500 mt-1">{{ currentSong.artist }}</p>
    </div>

    <div class="flex items-center justify-between w-full mt-8 px-4">
      
      <button @click="prevSong" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 fill-gray-700" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
      </button>

      <button 
        @click="togglePlay"
        class="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full hover:scale-110 transition-transform shadow-lg"
      >
        <div v-if="!isPlaying" class="ml-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div v-else>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 fill-white" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </div>
      </button>

      <button @click="nextSong" class="p-2 hover:bg-gray-100 rounded-full transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 fill-gray-700" viewBox="0 0 24 24"><path d="m6 18 8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
      </button>

    </div>

    <div class="w-full mt-8 bg-gray-200 h-1.5 rounded-full overflow-hidden">
      <div 
        class="bg-gray-800 h-full transition-all duration-1000"
        :style="{ width: isPlaying ? '45%' : '20%' }"
      ></div>
    </div>
  </div>
</template>