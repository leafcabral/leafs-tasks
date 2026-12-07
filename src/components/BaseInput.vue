<script setup lang="ts">
	const value = defineModel()
</script>

<template>
	<input class="border-2 border-black bg-gray-300 px-2 py-0 min-w-20" v-model="value" />
</template>
