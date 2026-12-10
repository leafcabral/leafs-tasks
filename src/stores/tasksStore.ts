import type { DateTimeString, Task } from '@/models/task.model'
import { fileSave, type FileWithHandle } from 'browser-fs-access'
import { get as getIDB, set as setIDB } from 'idb-keyval'
import { defineStore } from 'pinia'
import { ref, toRaw, watch } from 'vue'

export const IDB_KEY_FILE = 'file-handler'
export const IDB_KEY_TASKS = 'tasks'
export const FILE_MIME_TYPE = 'application/json'

export const useTaskStore = defineStore('tasks', () => {
	const tasks = ref<Task[]>([])
	const fileHandler = ref<FileSystemFileHandle>()
	const file = ref<File>()
	const fileWatcherID = ref(0)

	const selectFile = async (fileWithHandle: FileWithHandle) => {
		if (fileWithHandle.handle === undefined) {
			throw Error('Failed to load handle from file')
		}

		stopWatchingFile()
		fileHandler.value = fileWithHandle.handle
		await setIDB(IDB_KEY_FILE, fileHandler.value)
		await loadDataFromFile()
	}

	const removeFile = async () => {
		fileHandler.value = undefined
		await setIDB(IDB_KEY_FILE, fileHandler.value)
		stopWatchingFile()
	}

	const reloadFile = async () => {
		if (!fileHandler.value) return
		file.value = await fileHandler.value.getFile()
	}

	const loadFileFromIDB = async () => {
		fileHandler.value = await getIDB(IDB_KEY_FILE)
	}

	const loadDataFromFile = async () => {
		if (!file.value) return

		try {
			const raw = await file.value?.text()
			tasks.value = JSON.parse(raw)
		} catch (e) {
			console.error('Failed to read file: ', e)
		}
	}

	const loadDataFromIDB = async () => {
		tasks.value = (await getIDB(IDB_KEY_TASKS)) ?? []
	}

	const saveToFile = async () => {
		if (!fileHandler.value) return

		const blob = new Blob([JSON.stringify(tasks.value)], { type: FILE_MIME_TYPE })
		await fileSave(blob, {}, fileHandler.value)
		await reloadFile()
	}

	const saveToIDB = async () => {
		await setIDB(IDB_KEY_TASKS, structuredClone(toRaw(tasks.value)))
	}

	const searchTask = (field: keyof Task, value: unknown) => {
		return tasks.value.findIndex((task) => task[field] === value)
	}

	const addTask = (task: Task) => {
		tasks.value.push(task)
	}

	const updateTask = (task: Task) => {
		const index = searchTask('id', task.id)
		if (index === -1) {
			console.warn(`Failed to update task, not find id ${task.id}`)
			return
		}

		tasks.value[index] = task
	}

	const changeStatus = (id: string, done: boolean) => {
		const index = searchTask('id', id)
		if (index === -1) {
			console.warn(`Failed to update task status, not find id ${id}`)
			return
		}

		tasks.value[index]!.done = done
		tasks.value[index]!.doneDate = done ? (new Date().toISOString() as DateTimeString) : undefined
	}

	const deleteTask = (id: string) => {
		const index = searchTask('id', id)
		if (index === -1) {
			console.warn(`Failed to find task of id ${id}`)
			return
		}

		tasks.value.splice(index, 1)
	}

	const getLists = () => [...new Set(tasks.value.map((task) => task.list).filter((list) => list))]

	const startWatchingFile = () => {
		fileWatcherID.value = setInterval(async () => {
			if (!fileHandler.value || !file.value) {
				stopWatchingFile()
				return
			}

			await loadDataFromFile()
		}, 3000)
	}

	const stopWatchingFile = () => clearInterval(fileWatcherID.value)

	watch(fileHandler, async (value) => {
		if (!value) {
			file.value = undefined
			return
		}

		await reloadFile()
	})
	watch(
		tasks,
		async () => {
			await Promise.all([saveToFile(), saveToIDB()])
		},
		{ deep: true },
	)

	return {
		tasks,
		file,
		selectFile,
		removeFile,
		loadFileFromIDB,
		loadDataFromFile,
		loadDataFromIDB,
		saveToFile,
		saveToIDB,
		addTask,
		updateTask,
		changeStatus,
		deleteTask,
		getLists,
		startWatchingFile,
		stopWatchingFile,
	}
})
