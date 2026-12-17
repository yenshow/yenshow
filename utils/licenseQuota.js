/**
 * 離線授權回應的配額整理（對應 YenShow 共用點數授權）
 * - quotas.points_pool.maxPoints：共用點數（主 LK＝上限；副 LK＝追加量）
 * - quotas[key].maxDevices：設備台數
 * - 舊格式：點數模組的 maxDevices、elevator.maxPoints
 */

export const POINTS_POOL_KEY = "points_pool";

/** 以「共用點數池」計量的功能（其餘為設備台數） */
export const POOL_FEATURE_KEYS = [
	"lighting",
	"hvac",
	"air_circulation",
	"drainage",
	"power",
	"energy",
	"fire",
	"emergency_rescue",
	"smoke_alarm",
	"environment",
	"security"
];

const isValidQuotaNumber = (value) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

/**
 * @param {{ features?: string[], quotas?: Record<string, any> | null, isExtension?: boolean }} license
 * @returns {{
 *   pool: { points: number, isExtension: boolean } | null,
 *   devices: { key: string, count: number }[],
 *   legacyPoints: { key: string, points: number }[],
 *   legacyUnlimited: string[]
 * }}
 */
export const buildQuotaSummary = ({ features, quotas, isExtension } = {}) => {
	const featureKeys = Array.isArray(features) ? features : [];
	const quotaMap = quotas && typeof quotas === "object" ? quotas : {};

	const poolPoints = quotaMap[POINTS_POOL_KEY]?.maxPoints;
	const pool = isValidQuotaNumber(poolPoints) ? { points: poolPoints, isExtension: Boolean(isExtension) } : null;

	const devices = [];
	const legacyPoints = [];

	Object.entries(quotaMap).forEach(([key, quota]) => {
		if (key === POINTS_POOL_KEY || !quota || typeof quota !== "object") return;

		if (POOL_FEATURE_KEYS.includes(key)) {
			if (isValidQuotaNumber(quota.maxDevices)) legacyPoints.push({ key, points: quota.maxDevices });
			return;
		}

		if (isValidQuotaNumber(quota.maxDevices)) devices.push({ key, count: quota.maxDevices });
		if (key === "elevator" && isValidQuotaNumber(quota.maxPoints)) legacyPoints.push({ key, points: quota.maxPoints });
	});

	const legacyPointKeys = legacyPoints.map((item) => item.key);
	const legacyUnlimited = pool
		? []
		: featureKeys.filter((key) => POOL_FEATURE_KEYS.includes(key) && !legacyPointKeys.includes(key));

	return { pool, devices, legacyPoints, legacyUnlimited };
};
