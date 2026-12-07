<script setup lang="ts">
	import { newTask, type Task } from '@/models/task.model'
	import { ref } from 'vue'
	import BaseInput from './BaseInput.vue'

	const emit = defineEmits<{
		submit: [Task]
	}>()

	const task = ref<Task>(newTask())

	const addTask = () => {
		emit('submit', task.value)
	}
</script>

<template>
	<form
		@submit.prevent="addTask"
		class="w-fit flex flex-col gap-4 border-4 border-black items-center p-4 *:w-50"
	>
		<BaseInput v-model="task.name" placeholder="Name" required />
		<BaseInput v-model="task.description" placeholder="Description" />

		<BaseInput v-model="task.date" placeholder="Date" type="date" />
		<BaseInput v-model="task.time" placeholder="Time" type="time" />

		<button type="submit" class="bg-amber-400 w-40! px-4">Create Task</button>
	</form>
</template>
