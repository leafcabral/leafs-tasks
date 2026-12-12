<script setup lang="ts">
	import type { Task } from '@/models/task.model'
	import { useTaskStore } from '@/stores/tasksStore'
	import { computed, ref } from 'vue'

	const tabs = ['lists', 'sorting', 'filtering'] as const
	const lists = computed(() => ['*', ...taskStore.getLists()])
	const sorts = ['date', 'name'] as const
	const filters = ['checked', 'date', 'time'] as const

	type TabType = (typeof tabs)[number]
	type SortType = (typeof sorts)[number]
	type FilterType = (typeof filters)[number]

	const sortsLabel = <Record<SortType, string>>{
		date: 'Date and time',
		name: 'Name and description',
	}
	const filtersLabels = <Record<FilterType, string>>{
		checked: 'Is checked',
		date: 'Has date',
		time: 'Has time',
	}

	const taskStore = useTaskStore()

	const selectedTab = ref<TabType | undefined>()
	const sortBy = ref<SortType>('date')
	const sortReversed = ref(false)
	const selectedList = ref('*')
	const selectedFilter = ref<Record<FilterType, boolean>>({
		checked: false,
		date: false,
		time: false,
	})

	const onclickTab = (event: Event) => {
		const target = event.target as HTMLInputElement
		const selectedValue = target.value as TabType

		if (selectedValue === selectedTab.value) {
			selectedTab.value = undefined
		} else {
			selectedTab.value = selectedValue
		}
	}

	const abCompare = (a: Task[keyof Task], b: Task[keyof Task]) =>
		!a || !b ? 0 : a === b ? 0 : a < b ? -1 : 1
	const sortFunc = (a: Task, b: Task) => {
		const currentSort = sortBy.value
		const fields: [keyof Task, keyof Task] =
			currentSort === 'date' ? ['date', 'time'] : ['name', 'description']

		const firstField = [a[fields[0]], b[fields[0]]]
		if (firstField.filter((i) => !i).length) return -1
		const byFirstParam = abCompare(firstField[0], firstField[1])

		const secondField = [a[fields[1]], b[fields[1]]]
		if (firstField.filter((i) => !i).length) return byFirstParam
		const bySecondParam = abCompare(secondField[0], secondField[1])

		return byFirstParam || bySecondParam
	}

	const filterFunc = (task: Task) => {
		const currentList = selectedList.value
		const currentFilter = selectedFilter.value

		const list = currentList === '*' || currentList === task.list
		let filter = true
		if (currentFilter.checked) filter &&= task.done
		if (currentFilter.date) filter &&= !!task.date
		if (currentFilter.time) filter &&= !!task.time

		return list && filter
	}

	defineExpose({ sortFunc, filterFunc, sortReversed })
</script>

<template>
	<fieldset class="**:[input]:hidden select-none flex flex-row gap-4">
		<template v-for="(v, idx) in tabs" :key="idx">
			<label :for="v" class="capitalize">
				<input type="radio" :value="v" :id="v" @click="onclickTab" />
				<span :class="selectedTab === v ? 'bg-green-500 text-black' : ''">{{ v }}</span>
			</label>
		</template>
	</fieldset>

	<section v-if="selectedTab" class="select-none ml-6 capitalize">
		<div v-if="selectedTab === 'sorting'" class="flex flex-row gap-4">
			<label for="reverseSort">
				<input type="checkbox" v-model="sortReversed" id="reverseSort" />
				Reverse sort
			</label>
			<template v-for="(v, idx) in sorts" :key="idx">
				<label :for="v">
					<input type="radio" v-model="sortBy" :value="v" :id="v" />
					{{ sortsLabel[v] }}
				</label>
			</template>
		</div>

		<div v-else-if="selectedTab === 'filtering'">
			<fieldset class="flex flex-row gap-4">
				<template v-for="(v, idx) in filters" :key="idx">
					<label :for="v">
						<input type="checkbox" v-model="selectedFilter[v]" :value="v" :id="v" />
						{{ filtersLabels[v] }}
					</label>
				</template>
			</fieldset>
		</div>

		<div v-else-if="selectedTab === 'lists'">
			<fieldset class="flex flex-row gap-4">
				<template v-for="(v, idx) in lists" :key="idx">
					<label :for="v">
						<input type="radio" v-model="selectedList" :value="v" :id="v" />
						{{ v }}
					</label>
				</template>
			</fieldset>
		</div>
	</section>
</template>
