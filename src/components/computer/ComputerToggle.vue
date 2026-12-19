<script setup lang="ts">
	import { useComputer } from '@/stores/computerStore.ts'
	import BaseToggle from '@/components/bases/BaseToggle.vue'

	defineProps<{
		id: string
	}>()

	const computerStore = useComputer()
	const checked = defineModel<boolean>()
</script>

<template>
	<BaseToggle
		:id="id"
		v-model="checked"
		class="block h-6 w-12 rounded-full bg-black/10 border-2 border-inset border-white/40 relative"
		style="box-shadow: 1px 2px 1px inset rgb(0 0 0 / 0.8)"
	>
		<div
			class="h-full aspect-square scale-120 rounded-full bg-computer border-3 border-outset ring-1 ring-black transition-all duration-300 absolute"
			:class="[
				checked ? 'border-green translate-x-5/4' : 'border-red',
				!computerStore.isOn ? 'border-gray-500! bg-computer/60' : '',
			]"
		></div>
	</BaseToggle>
</template>
