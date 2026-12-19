<script setup lang="ts">
	import { newTask, type Task } from '@/models/TaskModel'
	import { ref, useTemplateRef, watch } from 'vue'
	import BaseInput from '@/components/bases/BaseInput.vue'
	import BaseComboBox from '@/components/bases/BaseComboBox.vue'
	import { useTaskStore } from '@/stores/tasksStore.ts'

	const props = defineProps<{
		task?: Task
	}>()

	const emit = defineEmits<{
		submit: [Task]
	}>()

	const taskStore = useTaskStore()
	const task = ref<Task>(newTask())
	const form = useTemplateRef('form')
	const resetButton = useTemplateRef('resetButton')

	const addTask = () => {
		emit('submit', task.value)
		resetButton.value?.click()
	}

	watch(
		() => props.task,
		(value) => {
			if (value) {
				task.value = { ...value }
			} else {
				task.value = newTask()
				resetButton.value?.click()
			}
		},
	)
</script>

<template>
	<form
		ref="form"
		@submit.prevent="addTask"
		class="size-fit flex flex-col gap-4 items-center p-4 *:w-50 **:[input]:text-black"
	>
		<slot name="before"></slot>

		<BaseInput v-model="task.name" ref="nameInput" placeholder="Name" required />
		<BaseInput v-model="task.description" placeholder="Description" />

		<BaseInput v-model="task.date" placeholder="Date" type="date" />
		<BaseInput v-model="task.time" placeholder="Time" type="time" />

		<BaseComboBox v-model="task.list" placeholder="List" :items="taskStore.getLists()" />

		<button type="submit" class="bg-amber-400 w-40! px-4 text-black">
			{{ props.task ? 'Update' : 'Create' }} Task
		</button>
		<button type="reset" ref="resetButton">Clear</button>
	</form>
</template>
