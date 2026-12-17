<script setup lang="ts">
	import { ref } from 'vue'

	const commands = ref<{ label: string; onclick?: () => void; to?: string }[]>([
		{ label: 'Go to old view', to: '/' },
		{ label: 'Add task', onclick: () => emit('addTask') },
	])

	const emit = defineEmits<{
		addTask: []
	}>()
</script>

<template>
	<div class="**:cursor-pointer *:hover:border-b *:h-6 flex flex-col items-start">
		<template v-for="(v, idx) in commands" :key="idx">
			<button v-if="v.onclick" @click="v.onclick">&gt; {{ v.label }}</button>
			<RouterLink v-if="v.to" :to="v.to">
				<p>&gt; {{ v.label }}</p>
			</RouterLink>
		</template>
	</div>
</template>
