<script setup lang="ts">
	defineProps<{
		id?: string
	}>()

	const checked = defineModel<boolean>()
</script>

<template>
	<label :for="id" class="cursor-pointer select-none">
		<input type="checkbox" :id="id" class="hidden" v-model="checked" v-bind="$attrs" />
		<slot></slot>
	</label>
</template>
