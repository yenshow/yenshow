<template>
	<article id="home-interactive" class="building-showcase" aria-labelledby="home-interactive-heading">
		<header class="showcase-heading">
			<div>
				<h2 id="home-interactive-heading">{{ t("home.intro.experience.title") }}</h2>
				<p>{{ t("home.intro.experience.description") }}</p>
			</div>
			<NuxtLink :to="localePath(INTERACTIVE_HUB_PATH)" class="hub-link">
				{{ t("home.intro.experience.hub_link") }} <span aria-hidden="true">↗</span>
			</NuxtLink>
		</header>

		<div class="showcase">
			<div class="building-stage">
				<div class="building-view">
					<NuxtImg
						class="cutaway"
						src="/interactive-scenes/building-cutaway.webp"
						alt=""
						width="1440"
						height="960"
						sizes="100vw xl:1280px"
						loading="lazy"
					/>
					<button
						v-for="zone in zoneList"
						:key="zone.id"
						type="button"
						class="hotspot"
						:class="{
							'is-dimmed': selected !== zone.id,
							'hotspot-label-left': zone.id === 'access',
							'hotspot-label-above': zone.id === 'parking'
						}"
						:style="{ left: `${zone.x}%`, top: `${zone.y}%` }"
						:aria-label="t(zoneKey(zone.id, 'label'))"
						:aria-pressed="selected === zone.id"
						aria-controls="building-scenario"
						@click="handleSelectZone(zone.id)"
					>
						<span class="hotspot-dot" aria-hidden="true"></span>
						<span class="hotspot-name" aria-hidden="true">{{ t(zoneKey(zone.id, "label")) }}</span>
					</button>
				</div>
			</div>

			<aside id="building-scenario" class="story-panel" aria-live="polite">
				<div class="floor-picker" role="group" :aria-label="t('home.intro.experience.select_zone')">
					<button
						v-for="zone in zoneList"
						:key="zone.id"
						type="button"
						:aria-pressed="selected === zone.id"
						@click="handleSelectZone(zone.id)"
					>
						<span class="floor-number">{{ zone.floor }}</span>
						<span class="floor-label">{{ t(zoneKey(zone.id, "label")) }}</span>
					</button>
				</div>

				<div class="story-body">
					<div
						class="scenario-picker"
						role="group"
						:aria-label="t('home.intro.experience.select_scenario')"
					>
						<button
							v-for="scenario in activeZone.scenarios"
							:key="scenario.id"
							type="button"
							:aria-pressed="selectedScenario === scenario.id"
							@click="selectedScenario = scenario.id"
						>
							{{ t(scenarioKey(selected, scenario.id, "chip")) }}
						</button>
					</div>

					<h3>{{ t(scenarioKey(selected, selectedScenario, "title")) }}</h3>

					<ol class="sequence" :aria-label="t('home.intro.experience.sequence')">
						<li v-for="(floorId, index) in activeFloors" :key="`${selectedScenario}-${index}`">
							<span class="event-node" aria-hidden="true"></span>
							<span class="event-floor">{{ floorById[floorId] }}</span>
							<span>{{ t(scenarioKey(selected, selectedScenario, `steps.${index}`)) }}</span>
						</li>
					</ol>

					<p class="scenario-outcome">
						<span class="outcome-label">{{ t("home.intro.experience.outcome_label") }}</span>
						{{ t(scenarioKey(selected, selectedScenario, "outcome")) }}
					</p>

					<NuxtLink :to="localePath(demoPaths[selected])" class="deep-link">
						{{ t(zoneKey(selected, "link")) }} <span aria-hidden="true">↗</span>
					</NuxtLink>
				</div>
			</aside>
		</div>
	</article>
</template>

<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { INTERACTIVE_HUB_PATH, interactiveModules } from "~/data/interactive/modules.js";

const { t } = useI18n();
const localePath = useLocalePath();
const demoPaths = Object.fromEntries(interactiveModules.map(({ id, path }) => [id, path]));

const zoneList = [
	{
		id: "parking",
		floor: "B1",
		x: 36,
		y: 80,
		floors: ["parking", "parking", "cctv"],
		scenarios: [{ id: "allow" }, { id: "deny" }]
	},
	{
		id: "access",
		floor: "1F",
		x: 68,
		y: 58,
		floors: ["access", "access", "cctv"],
		scenarios: [{ id: "grant" }, { id: "deny" }]
	},
	{
		id: "cctv",
		floor: "2F",
		x: 63,
		y: 33,
		scenarios: [
			{ id: "alert", floors: ["parking", "cctv", "cctv"] },
			{ id: "playback", floors: ["access", "cctv", "cctv"] }
		]
	}
];

const floorById = Object.fromEntries(zoneList.map(({ id, floor }) => [id, floor]));
const zoneKey = (id, key) => `home.intro.experience.zones.${id}.${key}`;
const scenarioKey = (zoneId, scenarioId, key) =>
	`home.intro.experience.zones.${zoneId}.scenarios.${scenarioId}.${key}`;

const selected = ref("parking");
const selectedScenario = ref("allow");
const activeZone = computed(() => zoneList.find((zone) => zone.id === selected.value));
const activeFloors = computed(() => {
	const scenario = activeZone.value.scenarios.find((item) => item.id === selectedScenario.value);
	return scenario?.floors ?? activeZone.value.floors;
});

const handleSelectZone = (id) => {
	selected.value = id;
	selectedScenario.value = zoneList.find((zone) => zone.id === id).scenarios[0].id;
};
</script>

<style scoped>
.building-showcase {
	width: min(calc(100% - clamp(1.5rem, 4vw, 3.5rem)), 92rem);
	margin-inline: auto;
	padding-inline: 0;
	scroll-margin-top: 1.5rem;
}

.showcase-heading {
	display: flex;
	flex-wrap: wrap;
	align-items: start;
	justify-content: space-between;
	gap: 0.75rem 1.5rem;
	margin-bottom: clamp(0.85rem, 2vw, 1.35rem);
}

.showcase-heading h2 {
	font-size: clamp(2rem, 3.6vw, 3.2rem);
	font-weight: 800;
	letter-spacing: -0.04em;
	line-height: 1.12;
}

.showcase-heading p {
	max-width: 36rem;
	margin-top: 0.45rem;
	color: var(--intro-muted);
	font-size: clamp(1.05rem, 1.4vw, 1.2rem);
	line-height: 1.55;
}

.hub-link {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	min-height: 2.5rem;
	color: #105d47;
	font-size: 1.05rem;
	font-weight: 750;
}

.hub-link:hover,
.deep-link:hover {
	text-decoration: underline;
}

.showcase {
	--mint: #b3ffd5;
	--line: #a8d2c235;
	display: grid;
	grid-template-columns: minmax(0, 1.7fr) minmax(20rem, 0.9fr);
	overflow: hidden;
	border: 1px solid #315d53;
	border-radius: clamp(0.7rem, 1.5vw, 1.1rem);
	background: #0a2424;
	box-shadow: 0 1rem 2.4rem #183f3924;
	color: #f1fff7;
}

.building-stage {
	position: relative;
	isolation: isolate;
	min-height: min(74vh, 40rem);
	overflow: hidden;
	background: #071b1b;
}

.building-view {
	position: absolute;
	inset: 3%;
}

.cutaway {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center 40%;
}

.hotspot {
	position: absolute;
	z-index: 2;
	display: flex;
	align-items: center;
	gap: 0.35rem;
	min-width: 2.5rem;
	min-height: 2.5rem;
	transform: translate(-1.25rem, -50%);
	text-align: start;
	transition: opacity 200ms ease, filter 200ms ease;
}

.hotspot.is-dimmed {
	opacity: 0.4;
	filter: saturate(0.55);
}

.hotspot-dot {
	display: grid;
	width: 2.5rem;
	height: 2.5rem;
	flex: 0 0 auto;
	place-items: center;
}

.hotspot-dot::before {
	width: 1.05rem;
	height: 1.05rem;
	border: 2px solid var(--mint);
	border-radius: 50%;
	background: #0f4c39;
	box-shadow: 0 0 0 0.24rem #163d33b0, 0 0 0.75rem #a3ffd680;
	content: "";
}

.hotspot[aria-pressed="true"] .hotspot-dot::before,
.hotspot:hover .hotspot-dot::before {
	background: var(--mint);
	box-shadow: 0 0 0 0.28rem #b3ffd560, 0 0 0.9rem var(--mint);
}

.hotspot-name {
	padding: 0.28rem 0.5rem;
	border: 1px solid #b3ffd580;
	border-radius: 0.3rem;
	background: #0a2222ed;
	color: white;
	font-size: clamp(0.78rem, 1.1vw, 0.92rem);
	font-weight: 700;
	white-space: nowrap;
}

.hotspot[aria-pressed="true"] .hotspot-name {
	background: var(--mint);
	color: #092b24;
}

.story-panel {
	display: flex;
	min-width: 0;
	flex-direction: column;
	border-left: 1px solid var(--line);
	background: radial-gradient(ellipse at top right, #21433a, transparent 78%), #0e2a27;
}

.floor-picker {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 0.35rem;
	padding: 0.9rem;
	border-bottom: 1px solid var(--line);
}

.floor-picker button,
.scenario-picker button {
	min-height: 2.65rem;
	border: 1px solid var(--line);
	color: #d7efe5;
	font-weight: 700;
	line-height: 1.2;
}

.floor-picker button {
	display: grid;
	align-content: center;
	justify-items: center;
	gap: 0.15rem;
	min-height: 3.35rem;
	padding: 0.4rem 0.3rem;
	border-radius: 0.45rem;
	font-size: 0.84rem;
}

.floor-label {
	overflow: hidden;
	max-width: 100%;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.floor-number,
.event-floor {
	color: var(--mint);
	font-variant-numeric: tabular-nums;
}

.floor-picker button:hover,
.floor-picker button[aria-pressed="true"],
.scenario-picker button:hover,
.scenario-picker button[aria-pressed="true"] {
	border-color: var(--mint);
	background: #265142;
	color: #f1fff7;
}

.story-body {
	display: flex;
	flex: 1;
	flex-direction: column;
	gap: 0.85rem;
	min-width: 0;
	padding: clamp(1rem, 2.2vw, 1.5rem);
}

.scenario-picker {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0.4rem;
}

.scenario-picker button {
	padding: 0.4rem 0.55rem;
	border-radius: 999px;
	font-size: 0.9rem;
}

.scenario-picker button[aria-pressed="true"] {
	background: #1f463c;
}

.story-body h3 {
	font-size: clamp(1.25rem, 1.8vw, 1.55rem);
	font-weight: 800;
	line-height: 1.25;
}

.sequence {
	display: grid;
}

.sequence li {
	display: grid;
	grid-template-columns: auto 1.8rem minmax(0, 1fr);
	align-items: baseline;
	gap: 0.45rem;
	padding-block: 0.48rem;
	color: #f1fff7;
	font-size: 1rem;
	line-height: 1.45;
}

.sequence li + li {
	border-top: 1px solid var(--line);
}

.event-node {
	width: 0.36rem;
	height: 0.36rem;
	align-self: center;
	border-radius: 50%;
	background: var(--mint);
	box-shadow: 0 0 0.45rem #b3ffd55a;
}

.event-floor {
	font-size: 0.82rem;
	font-weight: 700;
}

.scenario-outcome {
	display: grid;
	gap: 0.2rem;
	padding: 0.7rem 0.85rem;
	border-inline-start: 2px solid var(--mint);
	background: #1b3d34;
	color: #edfff5;
	font-size: 0.95rem;
	line-height: 1.5;
}

.outcome-label {
	color: var(--mint);
	font-size: 0.8rem;
	font-weight: 750;
}

.deep-link {
	display: inline-flex;
	align-items: center;
	gap: 0.3rem;
	align-self: start;
	min-height: 2.6rem;
	margin-top: auto;
	color: var(--mint);
	font-size: 0.95rem;
	font-weight: 700;
}

.showcase :is(a, button):focus-visible,
.hub-link:focus-visible {
	outline: 2px solid currentColor;
	outline-offset: 2px;
}

@media (max-width: 1023px) {
	.showcase {
		grid-template-columns: minmax(0, 1fr);
	}

	.building-stage {
		min-height: 0;
		aspect-ratio: 3 / 2;
	}

	.story-panel {
		border-top: 1px solid var(--line);
		border-left: 0;
	}
}

@media (max-width: 639px) {
	.hotspot {
		flex-direction: column;
		align-items: center;
		gap: 0;
		transform: translate(-50%, -1.25rem);
		text-align: center;
	}

	.hotspot-label-above {
		flex-direction: column-reverse;
		transform: translate(-50%, calc(-100% + 1.25rem));
	}

	.floor-label {
		display: none;
	}
}

@media (min-width: 640px) {
	.hotspot-label-left {
		flex-direction: row-reverse;
		transform: translate(calc(-100% + 1.25rem), -50%);
	}
}

@media (prefers-reduced-motion: reduce) {
	.hotspot {
		transition: none;
	}
}
</style>
