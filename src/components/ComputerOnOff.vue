<script setup lang="ts">
	import { useComputer } from '@/stores/computerStore'

	const computerStore = useComputer()
</script>

<template>
	<button
		class="aspect-square w-fit p-1 bg-computer/50 rounded-full border-2 border-outset border-current active:border-inset active:brightness-90 cursor-pointer ring-1 ring-black"
		:class="computerStore.isOn ? 'text-green border-green' : 'text-red border-red'"
		@click="computerStore.isOn = !computerStore.isOn"
	>
		<span class="font-bold">&#9211;</span>
	</button>
</template>
