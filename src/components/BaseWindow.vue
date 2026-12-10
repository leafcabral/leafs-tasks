<script setup lang="ts">
	import { nextTick, ref, useTemplateRef, watch } from 'vue'

	defineProps<{
		title?: string
	}>()

	const emit = defineEmits<{
		close: []
	}>()

	const visible = defineModel<boolean>('visible')

	const window = useTemplateRef('window')
	const isFollowing = ref(false)
	const position = ref({ x: 0, y: 0 })

	let wasMinimized = false

	const operations = [
		{
			label: '-',
			onclick: () => {
				visible.value = false
				wasMinimized = true
				emit('close')
			},
		},
		{
			label: 'X',
			onclick: () => {
				visible.value = false
				wasMinimized = false
				emit('close')
			},
		},
	]

	const startFollow = (event: PointerEvent) => {
		if (!window.value) return

		window.value.setPointerCapture(event.pointerId)
		isFollowing.value = true

		// diff from TopLeft pos to click pos
		// subtracting delta from pointer pos will make it static in relation to the window
		const delta = {
			x: event.clientX - position.value.x,
			y: event.clientY - position.value.y,
		}
		window.value.onpointermove = (event: PointerEvent) => {
			if (event.buttons !== 1) {
				return
			}

			position.value = {
				x: event.clientX - delta.x,
				y: event.clientY - delta.y,
			}
		}
	}

	const stopFollow = () => {
		if (!window.value) return

		isFollowing.value = false
		window.value.onpointermove = null
	}

	watch(visible, async (value) => {
		if (value && !wasMinimized) {
			await nextTick()
			position.value = {
				x: (innerWidth - window.value!.clientWidth) / 2,
				y: (innerHeight - window.value!.clientHeight) / 2,
			}
		}
	})
</script>

<template>
	<Transition name="window">
		<div
			ref="window"
			v-show="visible"
			@pointerdown.left.self="startFollow"
			@pointerup="stopFollow"
			@pointercancel="stopFollow"
			:style="{ translate: `${position.x}px ${position.y}px` }"
			style="border-style: outset !important"
			class="fixed inset-0 size-fit border-4 bg-gray-200 border-gray-50 items-center px-4 py-3"
			:class="isFollowing ? 'select-none' : 'select-auto'"
		>
			<header
				class="flex flex-row justify-between gap-8 mb-2"
				@pointerdown.left.self="startFollow"
				@pointerup="stopFollow"
				@pointercancel="stopFollow"
			>
				<h1 class="w-fit pointer-events-none justify-self-start">{{ title }}</h1>

				<div class="flex flex-row w-fit gap-2">
					<button
						v-for="operation in operations"
						:key="operation.label"
						class="font-mono cursor-pointer leading-0 text-center size-6! border-4 [border-style:outset]! border-gray-100 hover:bg-black/10 focus-within:[border-style:inset]!"
						@click="operation.onclick"
						@pointerout="(e) => e.currentTarget!.blur()"
					>
						{{ operation.label }}
					</button>
				</div>
			</header>

			<div class="border-4 bg-black text-white" style="border-style: inset !important">
				<slot></slot>
			</div>
		</div>
	</Transition>
</template>

<style>
	.window-enter-active,
	.window-leave-active {
		transition: scale 100ms ease-out;
		transform-origin: top left;
	}

	.window-enter-from,
	.window-leave-to {
		scale: 0;
	}
</style>
