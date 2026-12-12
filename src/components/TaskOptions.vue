<script setup lang="ts">
	import { ref } from 'vue'

	const tabs = ['lists', 'sorting', 'filtering'] as const
	type TabType = (typeof tabs)[number]

	const selectedTab = ref<TabType | undefined>()

	const selectTab = (event: Event) => {
		const target = event.target as HTMLInputElement
		const selectedValue = target.value as TabType

		if (selectedValue === selectedTab.value) {
			selectedTab.value = undefined
		} else {
			selectedTab.value = selectedValue
		}
	}
</script>

<template>
	<fieldset class="**:[input]:hidden select-none flex flex-row gap-4">
		<template v-for="(v, idx) in tabs" :key="idx">
			<label :for="v" class="capitalize">
				<input type="radio" :value="v" :id="v" @click="selectTab" />
				<span :class="selectedTab === v ? 'bg-green-500 text-black' : ''">{{ v }}</span>
			</label>
		</template>
	</fieldset>
</template>
