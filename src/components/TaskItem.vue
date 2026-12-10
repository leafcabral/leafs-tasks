<script setup lang="ts">
	import type { Task } from '@/models/task.model'
	import { useTaskStore } from '@/stores/tasksStore.ts'

	const props = defineProps<{
		task: Task
	}>()

	const taskStore = useTaskStore()

	const deleteTask = () => taskStore.deleteTask(props.task.id)
</script>

<template>
	<article class="w-fit flex flex-row gap-4 items-baseline">
		<button class="font-mono text-xs select-none" @click="deleteTask">del</button>

		<h1 class="font-medium">{{ task.name }}</h1>
		<p class="max-w-[20ch] whitespace-nowrap overflow-hidden text-ellipsis" v-if="task.description">
			{{ task.description }}
		</p>
		<p v-if="task.date">({{ task.date }} - {{ task.time }})</p>
	</article>
</template>
