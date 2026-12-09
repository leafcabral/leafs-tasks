<script setup lang="ts">
	import { newTask, type Task } from '@/models/task.model'
	import { ref, useTemplateRef } from 'vue'
	import BaseInput from './BaseInput.vue'

	const emit = defineEmits<{
		submit: [Task]
	}>()

	const task = ref<Task>(newTask())
	const form = useTemplateRef('form')
	const resetButton = useTemplateRef('resetButton')
	const position = ref({ x: 0, y: 0 })

	const addTask = () => {
		emit('submit', task.value)
		resetButton.value?.click()
	}

	const startFollow = (event: PointerEvent) => {
		if (!form.value) return

		form.value.setPointerCapture(event.pointerId)

		// diff from TopLeft pos to click pos
		// subtracting delta from pointer pos will make it static in relation to the window
		const delta = {
			x: event.clientX - position.value.x,
			y: event.clientY - position.value.y,
		}
		form.value.onpointermove = (event: PointerEvent) => {
			if (event.buttons !== 1) {
				return
			}

			position.value = {
				x: event.clientX - delta.x,
				y: event.clientY - delta.y,
			}
		}
	}

	const stopFollow = () => {
		if (!form.value) return

		form.value.onpointermove = null
	}
</script>

<template>
	<form
		ref="form"
		@submit.prevent="addTask"
		@pointerdown.left.self="startFollow"
		@pointerup="stopFollow"
		@pointercancel="stopFollow"
		:style="{ transform: `translate(${position.x}px, ${position.y}px)` }"
		class="size-fit flex flex-col gap-4 border-4 bg-white border-black items-center p-4 *:w-50"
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
