<script setup lang="ts">
	import BaseInput from '@/components/bases/BaseInput.vue'

	defineProps<{
		items: unknown[]
	}>()

	const value = defineModel()

	const selectOption = (option: unknown) => {
		value.value = option
	}
</script>

<template>
	<div class="relative w-fit focus-within:*:[ul]:flex">
		<BaseInput v-model="value" v-bind="$attrs" />
		<ul
			class="border-2 border-black border-t-0 bg-gray-200 text-black z-10 absolute w-full hidden flex-col px-1"
			v-show="items.length"
		>
			<button
				type="button"
				v-for="(label, index) in items"
				:key="index"
				@click="selectOption(label)"
				class="text-start p-1 not-last:border-b hover:bg-black/10 cursor-pointer"
			>
				{{ label }}
			</button>
		</ul>
	</div>
</template>
