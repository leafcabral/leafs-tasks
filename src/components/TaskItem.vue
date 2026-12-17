<script setup lang="ts">
	import type { Task } from '@/models/task.model'
	import { useTaskStore } from '@/stores/tasksStore.ts'

	const props = defineProps<{
		task: Task
	}>()

	const taskStore = useTaskStore()

	const deleteTask = () => taskStore.deleteTask(props.task.id)
	const updateStatus = (event: Event) =>
		taskStore.changeStatus(props.task.id, (event!.target as HTMLInputElement).checked)
</script>

<template>
	<article class="w-fit flex flex-row gap-4 items-baseline">
		<button class="font-mono text-xs select-none" @click.prevent="deleteTask">del</button>
		<input type="checkbox" @click.stop="updateStatus" :checked="task.done" />

		<h1 class="font-medium">{{ task.name }}</h1>
		<p class="max-w-[20ch] whitespace-nowrap overflow-hidden text-ellipsis" v-if="task.description">
			{{ task.description }}
		</p>

		<div class="*:text-sm">
			<p v-if="task.date && task.time">({{ task.date }} - {{ task.time }})</p>
			<p v-else-if="task.date">({{ task.date }})</p>
		</div>
	</article>
</template>
