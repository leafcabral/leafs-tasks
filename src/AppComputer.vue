<script setup lang="ts">
	import ComputerOnOff from './components/computer/ComputerPowerButton.vue'
	import ComputerToggle from './components/computer/ComputerToggle.vue'
	import Computer from './components/computer/ComputerWrapper.vue'
	import FileManager from './components/computer/ComputerDiskDrive.vue'
</script>

<template>
	<Computer>
		<template #computer>
			<section class="flex flex-col gap-2 p-4" style="font-family: cursive">
				<ComputerOnOff class="ml-auto" />

				<hr />

				<label for="file-enabled" class="select-none flex gap-2">
					<ComputerToggle id="file-enabled" />
					<span>File Sync Enabled</span>
				</label>
				<FileManager />
			</section>
		</template>
	</Computer>
</template>
