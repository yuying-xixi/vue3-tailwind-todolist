<script setup lang="ts">
import { ref, computed } from 'vue';

// 定义歌曲类型
interface Song {
  id: number;
  title: string;
  artist: string;
  cover: string;
  url: string;
}

// 模拟播放列表
const playlist: Song[] = [
  {
    id: 1,
    title: "午后咖啡",
    artist: "路人甲",
    cover: "https://picsum.photos/200?random=1",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "深夜电台",
    artist: "某艺人",
    cover: "https://picsum.photos/200?random=2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "城市霓虹",
    artist: "乐队组合",
    cover: "https://picsum.photos/200?random=3",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
]

// 状态管理
const currentIndex = ref(0);   // 当前播放第几首
const isPlaying = ref(false);  // 是否正在播放
const audio = new Audio(); // 创建一个Audio对象


// 计算属性：获取当前正在播放的歌曲对象
const currentSong = computed(() => playlist[currentIndex.value]);

audio.src = currentSong.value.url

// 控制逻辑
const togglePlay = async () => {
  const song = currentSong.value

  audio.src = song.url

  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    await audio.play()
    isPlaying.value = true
  }
}

// 下一首歌曲
const nextSong = async () => {
  currentIndex.value = (currentIndex.value + 1) % playlist.length

  audio.src = currentSong.value.url
  await audio.play()

  isPlaying.value = true
}

// 上一首歌曲
const prevSong = async () => {
  currentIndex.value =
    (currentIndex.value - 1 + playlist.length) % playlist.length

  audio.src = currentSong.value.url
  await audio.play()

  isPlaying.value = true
}

</script>

<template>
  <div
    class="w-full h-full flex flex-col bg-white rounded-3xl shadow-2xl p-4 overflow-hidden"
  >
    <!-- 封面 -->
    <div
      class="flex-1 flex items-center justify-center min-h-0"
    >
      <div class="relative h-full aspect-square max-h-full group">
        <img
          :src="currentSong.cover"
          :alt="currentSong.title"
          class="w-full h-full object-cover rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-105"
          :class="{ 'animate-pulse': isPlaying }"
        />

        <div
          v-if="isPlaying"
          class="absolute bottom-2 right-2 flex gap-1 items-end h-4"
        >
          <div class="w-1 h-2 bg-green-400 animate-bounce"></div>
          <div class="w-1 h-4 bg-green-400 animate-bounce"></div>
          <div class="w-1 h-3 bg-green-400 animate-bounce"></div>
        </div>
      </div>
    </div>

    <!-- 歌曲信息 -->
    <div class="shrink-0 mt-3 text-center">
      <h2
        class="font-bold text-gray-800 truncate text-base"
      >
        {{ currentSong.title }}
      </h2>

      <p class="text-gray-500 text-sm mt-1">
        {{ currentSong.artist }}
      </p>
    </div>

    <!-- 控制按钮 -->
    <div
      class="shrink-0 flex items-center justify-between mt-4 px-2"
    >
      <button
        @click="prevSong"
        class="p-2 hover:bg-gray-100 rounded-full"
      >
        ◀
      </button>

      <button
        @click="togglePlay"
        class="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-full"
      >
        {{ isPlaying ? '❚❚' : '▶' }}
      </button>

      <button
        @click="nextSong"
        class="p-2 hover:bg-gray-100 rounded-full"
      >
        ▶
      </button>
    </div>

    <!-- 进度条 -->
    <div
      class="shrink-0 mt-4 bg-gray-200 h-1.5 rounded-full overflow-hidden"
    >
      <div
        class="bg-gray-800 h-full transition-all duration-1000"
        :style="{
          width: isPlaying ? '45%' : '20%'
        }"
      />
    </div>
  </div>
</template>