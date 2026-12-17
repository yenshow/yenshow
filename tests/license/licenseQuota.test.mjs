import test from "node:test";
import assert from "node:assert/strict";
import { buildQuotaSummary } from "../../utils/licenseQuota.js";

test("純設備主 LK 只有設備台數，沒有共用點數", () => {
	const summary = buildQuotaSummary({ features: ["surveillance"], quotas: { surveillance: { maxDevices: 4 } } });
	assert.equal(summary.pool, null);
	assert.deepEqual(summary.devices, [{ key: "surveillance", count: 4 }]);
	assert.deepEqual(summary.legacyPoints, []);
	assert.deepEqual(summary.legacyUnlimited, []);
});

test("副 LK 追加共用點數", () => {
	const summary = buildQuotaSummary({
		features: ["environment"],
		quotas: { points_pool: { maxPoints: 100 } },
		isExtension: true
	});
	assert.deepEqual(summary.pool, { points: 100, isExtension: true });
	assert.deepEqual(summary.devices, []);
	assert.deepEqual(summary.legacyUnlimited, []);
});

test("共用點數 0 保留為有效值", () => {
	const summary = buildQuotaSummary({ features: ["lighting"], quotas: { points_pool: { maxPoints: 0 } } });
	assert.deepEqual(summary.pool, { points: 0, isExtension: false });
});

test("電梯台數與共用點數分開呈現", () => {
	const summary = buildQuotaSummary({
		features: ["elevator", "lighting"],
		quotas: { elevator: { maxDevices: 2 }, points_pool: { maxPoints: 100 } }
	});
	assert.deepEqual(summary.devices, [{ key: "elevator", count: 2 }]);
	assert.equal(summary.pool.points, 100);
});

test("舊格式：點數模組 maxDevices 與電梯 maxPoints 標為舊點數", () => {
	const summary = buildQuotaSummary({
		features: ["lighting", "elevator", "hvac"],
		quotas: { lighting: { maxDevices: 100 }, elevator: { maxDevices: 2, maxPoints: 30 } }
	});
	assert.equal(summary.pool, null);
	assert.deepEqual(summary.devices, [{ key: "elevator", count: 2 }]);
	assert.deepEqual(summary.legacyPoints, [
		{ key: "lighting", points: 100 },
		{ key: "elevator", points: 30 }
	]);
	assert.deepEqual(summary.legacyUnlimited, ["hvac"]);
});

test("無效配額（負數、小數、字串）被忽略", () => {
	const summary = buildQuotaSummary({
		features: ["surveillance"],
		quotas: { points_pool: { maxPoints: -1 }, surveillance: { maxDevices: "4" } }
	});
	assert.equal(summary.pool, null);
	assert.deepEqual(summary.devices, []);
});

test("quotas 為 null 時不報錯", () => {
	const summary = buildQuotaSummary({ features: [], quotas: null });
	assert.equal(summary.pool, null);
	assert.deepEqual(summary.devices, []);
});
