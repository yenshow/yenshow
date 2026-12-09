<template>
	<section class="border-t border-slate-200 bg-white py-12 md:py-16" aria-labelledby="platform-footer-heading">
		<div class="container mx-auto max-w-3xl px-4 text-center md:px-8">
			<h2 id="platform-footer-heading" class="sr-only">{{ demoCta }}</h2>
			<div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
				<NuxtLink
					:to="demoTo"
					:class="[
						'inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
						accentSolid
					]"
					:aria-label="demoCta"
					tabindex="0"
				>
					{{ demoCta }}
				</NuxtLink>
				<NuxtLink
					:to="backTo"
					class="inline-flex items-center justify-center rounded-lg px-5 py-3 text-base font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
					:aria-label="backLabel"
					tabindex="0"
				>
					{{ backLabel }}
				</NuxtLink>
			</div>
		</div>
	</section>
</template>

<script setup>
defineProps({
	demoTo: { type: String, required: true },
	demoCta: { type: String, required: true },
	backTo: { type: String, required: true },
	backLabel: { type: String, required: true },
	accentSolid: { type: String, default: "bg-blue-600" }
});
</script>
