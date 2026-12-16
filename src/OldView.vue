<script setup lang="ts">
	import { computed, onMounted, ref } from 'vue'
	import FormTask from '@/components/FormTask.vue'
	import { set } from 'idb-keyval'
	import TaskItem from './components/TaskItem.vue'
	import { IDB_KEY_FILE, IDB_KEY_TASKS, useTaskStore } from './stores/tasksStore.ts'
	import FileManager from './components/FileManagerOld.vue'
	import type { Task } from './models/task.model.ts'
	import BaseWindow from './components/BaseWindow.vue'

	const taskStore = useTaskStore()
	const filteredTasks = computed(() =>
		taskStore.tasks
			.toSorted((a, b) => {
				const abCompare = (a: string, b: string) => (a === b ? 0 : a < b ? -1 : 1)

				if (sortBy.value === 'date') {
					if (!a.date || !b.date) return -1
					const byDate = abCompare(a.date, b.date) * (reverseSort.value ? -1 : 1)

					if (!a.time || !b.time) return byDate
					const byTime = abCompare(a.time, b.time) * (reverseSort.value ? -1 : 1)

					return byDate || byTime
				} else if (sortBy.value === 'name') {
					const byName = abCompare(a.name, b.name)
					if (!a.description || !b.description) return byName
					return byName || abCompare(a.description, b.description)
				} else {
					return 0
				}
			})
			.filter((task) => {
				if (selectedList.value === task.list || selectedList.value === '*') {
					return true
				}

				if (selectedList.value === 'Default') {
					return !task.list
				}

				return false
			})
			.filter((task) => {
				let shallPass = true
				if (filters.value.checked) shallPass &&= task.done
				if (filters.value.date) shallPass &&= task.date !== undefined && task.date.length > 0
				if (filters.value.time) shallPass &&= task.time !== undefined && task.time.length > 0

				return shallPass
			}),
	)
	const reverseSort = ref(false)
	const sortBy = ref<'name' | 'date'>('date')
	const formVisible = ref(false)
	const selectedTask = ref<Task>()
	const selectedList = ref('*')
	const filters = ref({
		checked: false,
		date: false,
		time: false,
	})

	const lists = computed(() => {
		return ['*', 'Default', ...taskStore.getLists()]
	})

	const clearData = async () => {
		await set(IDB_KEY_FILE, undefined)
		await set(IDB_KEY_TASKS, undefined)
		await taskStore.removeFile()
	}

	const onFormSubmitted = (task: Task) => {
		if (selectedTask.value) {
			taskStore.updateTask(task)
		} else {
			taskStore.addTask(task)
		}
		formVisible.value = false
		selectedTask.value = undefined
	}

	const openNewTask = () => {
		selectedTask.value = undefined
		formVisible.value = true
	}

	const openTask = (task: Task) => {
		selectedTask.value = task
		formVisible.value = true
	}

	onMounted(async () => {
		await taskStore.loadDataFromIDB()
	})
</script>

<template>
	<main class="px-8 py-6 flex flex-col gap-8">
		<section>
			<h3 class="font-medium">Actions</h3>

			<div class="*:cursor-pointer *:hover:border-b *:h-6 flex flex-col items-start font-mono">
				<button @click="clearData" class="text-red-500">&gt; Blow up!</button>
				<button @click="openNewTask">&gt; Create new task</button>
				<RouterLink to="/test">
					<button class="cursor-pointer">&gt; Go to TesteView</button>
				</RouterLink>
			</div>
		</section>

		<FileManager />

		<div class="flex flex-row gap-8">
			<fieldset>
				<legend>Sort by:</legend>

				<label for="nameSort">
					<input type="radio" v-model="sortBy" value="name" id="nameSort" />
					Name and description
				</label>
				<label for="dateSort">
					<input type="radio" v-model="sortBy" value="date" id="dateSort" />
					Date and time
				</label>

				<br />
				<label for="reverseSort">
					<input type="checkbox" v-model="reverseSort" id="reverseSort" />
					Reverse sort
				</label>
			</fieldset>

			<fieldset class="flex flex-col">
				<legend>Filter:</legend>

				<template
					v-for="filter in <{ id: string; value: keyof typeof filters; label: string }[]>[
						{ id: 'filterChecked', value: 'checked', label: 'Checked' },
						{ id: 'filterDate', value: 'date', label: 'Has date' },
						{ id: 'filterTime', value: 'time', label: 'Has time' },
					]"
					:key="filter.id"
				>
					<label :for="filter.id">
						<input
							type="checkbox"
							v-model="filters[filter.value]"
							:value="filter.value"
							:id="filter.id"
						/>
						{{ filter.label }}
					</label>
				</template>
			</fieldset>

			<fieldset>
				<legend>Lists</legend>
				<div class="flex flex-row gap-2">
					<button
						v-for="(value, index) in lists"
						:key="index"
						class="bg-gray-100 border-2 px-1"
						:class="selectedList === value ? 'bg-gray-300' : ''"
						@click="selectedList = value as string"
					>
						{{ value }}
					</button>
				</div>
			</fieldset>
		</div>

		<ul class="flex flex-col">
			<TaskItem
				v-for="task in filteredTasks"
				:key="task.id"
				:task="task"
				class="cursor-pointer"
				@click="openTask(task)"
			/>
		</ul>

		<BaseWindow
			:title="selectedTask ? 'Edit Task' : 'Create Task'"
			:visible="formVisible"
			@close="formVisible = false"
		>
			<FormTask @submit="onFormSubmitted" :task="selectedTask" />
		</BaseWindow>
	</main>
</template>
