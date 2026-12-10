export type DateString = `${number}-${number}-${number}`
export type TimeString = `${number}:${number}:${number}`

export type Task = {
	id: string
	name: string
	description?: string
	date?: DateString
	time?: TimeString
	list?: string
}

export const newTask = () =>
	<Task>{
		id: crypto.randomUUID(),
		name: '',
	}
