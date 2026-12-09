<template>
	<article
		id="yscp-article"
		class="yscp-section container relative mx-auto max-w-6xl px-5 md:px-8"
		aria-labelledby="home-yscp-heading"
	>
		<header class="mx-auto max-w-3xl text-center">
			<p class="yscp-name">{{ t("home.intro.yscp.name") }}</p>
			<h2 id="home-yscp-heading" class="yscp-heading">{{ t("home.intro.yscp.heading") }}</h2>
			<p class="yscp-lead">{{ t("home.intro.yscp.lead") }}</p>
		</header>

		<ol class="yscp-groups" role="list">
			<li v-for="(group, index) in capabilityGroups" :key="group.id" class="yscp-group">
				<div class="yscp-group-index" aria-hidden="true">{{ String(index + 1).padStart(2, "0") }}</div>
				<div>
					<h3 class="yscp-group-title">{{ group.title }}</h3>
					<p class="yscp-group-purpose">{{ group.purpose }}</p>
					<ul class="yscp-items" role="list">
						<li v-for="item in group.items" :key="item.label">
							<NuxtLink
								v-if="item.to"
								:to="item.to"
								class="yscp-item-link"
								:aria-label="item.ariaLabel || item.label"
							>
								{{ item.label }}
							</NuxtLink>
							<span v-else class="yscp-item-text">{{ item.label }}</span>
						</li>
					</ul>
				</div>
			</li>
		</ol>
	</article>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const localePath = useLocalePath();

/** 僅連到實際存在的頁面路徑，不加不存在的 hash 錨點 */
const capabilityGroups = computed(() => [
	{
		id: "video",
		title: t("home.intro.yscp.groups.video.title"),
		purpose: t("home.intro.yscp.groups.video.purpose"),
		items: [
			{
				label: t("home.intro.yscp.groups.video.items.cctv"),
				to: localePath("/interactive/cctv"),
				ariaLabel: t("home.intro.yscp.groups.video.items.cctv_aria")
			},
			{ label: t("home.intro.yscp.groups.video.items.analytics") }
		]
	},
	{
		id: "access",
		title: t("home.intro.yscp.groups.access.title"),
		purpose: t("home.intro.yscp.groups.access.purpose"),
		items: [
			{
				label: t("home.intro.yscp.groups.access.items.face"),
				to: localePath("/interactive/access"),
				ariaLabel: t("home.intro.yscp.groups.access.items.face_aria")
			},
			{
				label: t("home.intro.yscp.groups.access.items.parking"),
				to: localePath("/interactive/parking"),
				ariaLabel: t("home.intro.yscp.groups.access.items.parking_aria")
			},
			{
				label: t("home.intro.yscp.groups.access.items.visitor"),
				to: localePath("/interactive/visitor"),
				ariaLabel: t("home.intro.yscp.groups.access.items.visitor_aria")
			},
			{
				label: t("home.intro.yscp.groups.access.items.intercom"),
				to: localePath("/interactive/intercom"),
				ariaLabel: t("home.intro.yscp.groups.access.items.intercom_aria")
			},
			{ label: t("home.intro.yscp.groups.access.items.attendance") }
		]
	},
	{
		id: "equipment",
		title: t("home.intro.yscp.groups.equipment.title"),
		purpose: t("home.intro.yscp.groups.equipment.purpose"),
		items: [
			{
				label: t("home.intro.yscp.groups.equipment.items.status"),
				to: localePath("/products/ysop"),
				ariaLabel: t("home.intro.yscp.groups.equipment.items.status_aria")
			},
			{
				label: t("home.intro.yscp.groups.equipment.items.environment"),
				to: localePath("/products/ysos"),
				ariaLabel: t("home.intro.yscp.groups.equipment.items.environment_aria")
			},
			{
				label: t("home.intro.yscp.groups.equipment.items.alarm"),
				to: localePath("/products/ysop"),
				ariaLabel: t("home.intro.yscp.groups.equipment.items.alarm_aria")
			}
		]
	},
	{
		id: "presentation",
		title: t("home.intro.yscp.groups.presentation.title"),
		purpose: t("home.intro.yscp.groups.presentation.purpose"),
		items: [
			{
				label: t("home.intro.yscp.groups.presentation.items.platform"),
				to: localePath("/interactive/platform"),
				ariaLabel: t("home.intro.yscp.groups.presentation.items.platform_aria")
			},
			{ label: t("home.intro.yscp.groups.presentation.items.signage") }
		]
	}
]);
</script>

<style scoped>
.yscp-section {
	--yscp-accent: #b91c1c;
	--yscp-ink: #182e2b;
	--yscp-muted: #435e59;
	scroll-margin-top: 1rem;
}

.yscp-name {
	display: inline-block;
	border-bottom: 2px solid color-mix(in srgb, var(--yscp-accent) 55%, transparent);
	padding-bottom: 0.35rem;
	color: var(--yscp-accent);
	font-size: 0.875rem;
	font-weight: 700;
	letter-spacing: 0.04em;
}

.yscp-heading {
	margin-top: 0.85rem;
	color: var(--yscp-ink);
	font-size: clamp(1.5rem, 3.2vw, 2.5rem);
	font-weight: 800;
	line-height: 1.25;
}

.yscp-lead {
	margin: 0.9rem auto 0;
	max-width: 40rem;
	color: var(--yscp-muted);
	font-size: clamp(1rem, 1.6vw, 1.2rem);
	line-height: 1.7;
}

.yscp-groups {
	display: grid;
	grid-template-columns: 1fr;
	gap: 0.85rem;
	margin: 2.5rem 0 0;
	padding: 0;
	list-style: none;
}

@media (min-width: 768px) {
	.yscp-groups {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem 1.15rem;
	}
}

.yscp-group {
	display: grid;
	grid-template-columns: auto 1fr;
	gap: 0.9rem 1rem;
	align-items: start;
	padding: 1.15rem 1.2rem;
	border: 1px solid color-mix(in srgb, var(--yscp-ink) 10%, transparent);
	border-left: 3px solid var(--yscp-accent);
	border-radius: 0.85rem;
	background: color-mix(in srgb, white 88%, #e8f2ea);
}

.yscp-group-index {
	min-width: 2.25rem;
	color: var(--yscp-accent);
	font-size: 1.05rem;
	font-weight: 800;
	letter-spacing: 0.04em;
	line-height: 1.2;
}

.yscp-group-title {
	margin: 0;
	color: var(--yscp-ink);
	font-size: 1.125rem;
	font-weight: 700;
}

.yscp-group-purpose {
	margin: 0.4rem 0 0;
	color: var(--yscp-muted);
	font-size: 0.95rem;
	line-height: 1.6;
}

.yscp-items {
	display: flex;
	flex-wrap: wrap;
	gap: 0.45rem;
	margin: 0.85rem 0 0;
	padding: 0;
	list-style: none;
}

.yscp-item-link,
.yscp-item-text {
	display: inline-flex;
	align-items: center;
	padding: 0.35rem 0.7rem;
	border-radius: 999px;
	font-size: 0.8125rem;
	line-height: 1.3;
}

.yscp-item-text {
	background: color-mix(in srgb, var(--yscp-ink) 6%, white);
	color: var(--yscp-muted);
}

.yscp-item-link {
	border: 1px solid color-mix(in srgb, var(--yscp-ink) 12%, transparent);
	background: white;
	color: var(--yscp-ink);
	text-decoration: none;
}

.yscp-item-link:hover,
.yscp-item-link:focus-visible {
	border-color: color-mix(in srgb, var(--yscp-accent) 40%, transparent);
	background: color-mix(in srgb, var(--yscp-accent) 8%, white);
	color: var(--yscp-accent);
	outline: none;
}

.yscp-item-link:focus-visible {
	box-shadow: 0 0 0 2px white, 0 0 0 4px color-mix(in srgb, var(--yscp-accent) 55%, transparent);
}
</style>
