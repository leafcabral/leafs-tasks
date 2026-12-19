<script setup lang="ts">
	import ComputerDiskDrive from './ComputerDiskDrive.vue'
	import ComputerPowerButton from './ComputerPowerButton.vue'
	import ComputerToggle from './ComputerToggle.vue'
</script>

<template>
	<section
		id="computer-wrapper"
		class="size-full flex flex-col gap-2 p-4 border-12 border-outset border-computer bg-computer/80"
		style="font-family: cursive"
	>
		<ComputerPowerButton class="ml-auto" />

		<hr />

		<label for="file-enabled" class="select-none flex gap-2">
			<ComputerToggle id="file-enabled" />
			<span>File Sync Enabled</span>
		</label>
		<ComputerDiskDrive />
	</section>
</template>
