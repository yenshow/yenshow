<template>
	<section class="bg-slate-50 py-14 md:py-20" aria-labelledby="work-scenario-heading">
		<div class="container mx-auto max-w-6xl px-4 md:px-8">
			<div class="mx-auto max-w-3xl text-center">
				<h2 id="work-scenario-heading" class="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-800">
					{{ heading }}
				</h2>
				<ol class="mt-6 md:mt-8 space-y-2 text-left sm:text-center list-decimal list-inside text-slate-600 text-base md:text-lg">
					<li v-for="(step, index) in steps" :key="index">{{ step }}</li>
				</ol>
			</div>

			<div class="mt-8 md:mt-12">
				<div class="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
					<img
						:src="image"
						:alt="heading"
						class="w-full h-auto object-contain"
						loading="lazy"
					/>

					<ul class="pointer-events-none absolute inset-0 hidden md:block" role="list" aria-hidden="true">
						<li
							v-for="annotation in annotations"
							:key="annotation.id"
							class="absolute max-w-[11rem] rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-medium text-slate-800 shadow-md ring-1 ring-slate-200"
							:style="{ top: annotation.top, left: annotation.left, transform: 'translate(-50%, -50%)' }"
						>
							<span
								:class="['mb-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white', accentSolid]"
								aria-hidden="true"
							>
								{{ annotation.index }}
							</span>
							<span class="block leading-snug">{{ annotation.label }}</span>
						</li>
					</ul>
				</div>

				<ol class="mt-4 space-y-2 md:hidden" role="list">
					<li
						v-for="annotation in annotations"
						:key="`mobile-${annotation.id}`"
						class="flex gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700"
					>
						<span
							:class="['mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white', accentSolid]"
							aria-hidden="true"
						>
							{{ annotation.index }}
						</span>
						<span>{{ annotation.label }}</span>
					</li>
				</ol>

				<p class="mt-3 text-center text-xs md:text-sm text-slate-500">{{ note }}</p>
			</div>

			<div class="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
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
			</div>
		</div>
	</section>
</template>

<script setup>
defineProps({
	heading: { type: String, required: true },
	steps: { type: Array, required: true },
	image: { type: String, required: true },
	annotations: { type: Array, required: true },
	note: { type: String, required: true },
	demoTo: { type: String, required: true },
	demoCta: { type: String, required: true },
	accentSolid: { type: String, default: "bg-blue-600" }
});
</script>
