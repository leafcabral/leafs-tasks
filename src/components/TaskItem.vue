<script setup lang="ts">
	import { useTaskStore } from '@/stores/tasksStore.ts'
	import type { Task } from './FormTask.vue'

	const props = defineProps<{
		task: Task
	}>()

	const taskStore = useTaskStore()

	const deleteTask = () => taskStore.deleteTask(props.task.uid)
</script>

<template>
	<article class="flex flex-row gap-4 items-baseline">
		<button class="font-mono text-xs select-none" @click="deleteTask">del</button>
		<h1 class="font-medium">{{ task.name }}</h1>
	</article>
</template>
