<script setup lang="ts">
	import { newTask, type Task } from '@/models/task.model'
	import { ref, useTemplateRef } from 'vue'
	import BaseInput from './BaseInput.vue'

	const emit = defineEmits<{
		submit: [Task]
	}>()

	const task = ref<Task>(newTask())
	const resetButton = useTemplateRef('resetButton')

	const addTask = () => {
		emit('submit', task.value)
		resetButton.value?.click()
	}
</script>

<template>
	<form
		@submit.prevent="addTask"
		class="w-fit flex flex-col gap-4 border-4 bg-white border-black items-center p-4 *:w-50"
	>
		<slot name="before"></slot>

		<BaseInput v-model="task.name" ref="nameInput" placeholder="Name" required />
		<BaseInput v-model="task.description" placeholder="Description" />

		<BaseInput v-model="task.date" placeholder="Date" type="date" />
		<BaseInput v-model="task.time" placeholder="Time" type="time" />

		<button type="submit" class="bg-amber-400 w-40! px-4">Create Task</button>
		<button type="reset" ref="resetButton">Clear</button>
	</form>
</template>
