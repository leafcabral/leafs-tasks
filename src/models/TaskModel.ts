export type DateString = `${number}-${number}-${number}`
export type TimeString = `${number}:${number}:${number}`
export type DateTimeString = `${DateString}T${TimeString}Z`

export type Task = {
	id: string
	name: string
	description?: string
	date?: DateString
	time?: TimeString
	list?: string
	done: boolean
	doneDate?: DateTimeString
}

export const newTask = () =>
	<Task>{
		id: crypto.randomUUID(),
		name: '',
		done: false,
	}
