<script setup lang="ts">
	import { ref } from 'vue'

	export type Task = { uid: string; name: string }

	const emit = defineEmits<{
		submit: [Task]
	}>()

	const taskName = ref('')

	const addTask = () => {
		emit('submit', { uid: crypto.randomUUID(), name: taskName.value })
	}
</script>

<template>
	<form
		@submit.prevent="addTask"
		class="w-fit flex flex-col gap-4 border-4 border-black items-center p-4"
	>
		<input
			type="text"
			v-model="taskName"
			required
			placeholder="Task Name"
			class="border-2 border-black bg-gray-300 px-2 w-40"
		/>
		<button type="submit" class="bg-amber-400 w-fit px-4">Create Task</button>
	</form>
</template>
