<script setup lang="ts">
	const on = defineModel<boolean>()
</script>

<template>
	<button
		class="aspect-square w-fit p-1 bg-computer/50 rounded-full border-2 border-outset border-current active:border-inset active:brightness-90 cursor-pointer ring-1 ring-black"
		:class="on ? 'text-green border-green' : 'text-red border-red'"
		@click="on = !on"
	>
		<span class="font-bold">&#9211;</span>
	</button>
</template>
