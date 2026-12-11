// src/index.ts
/**
* Astravia keeps its model providers in ~/.astravia/agent/models.json. With no `model`
* key the Agents row is a switch: switching Astravia on writes `providers.magpie`
* there, switching it off puts the file back. Astravia 0.6.47+ reads an entry marked
* `source: "magpie"` as owned by Magpie: it shows it read-only and leaves the key
* in the file, so Magpie can still see it is connected.
*/
const agent = {
	id: "astravia",
	name: "Astravia",
	icon: [
		"data:image/png;base64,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",
		"5/mZebdzVXHJkAAAAASUVORK5CYII="
	].join(""),
	ua: ["astravia"],
	dir: "~/.astravia/agent",
	config: "~/.astravia/agent/models.json",
	format: "json",
	notice: "Astravia 0.6.47+ shows Magpie's models in its model picker right away; choose a model there. Astravia 0.6.47 及以上会立即在模型选择器里显示 Magpie 的模型，在 Astravia 里选择即可。",
	library: {
		instructions: "~/.astravia/agent/AGENTS.md",
		mcp: "~/.astravia/agent/mcp.json",
		mcpFormat: "claude",
		skills: "~/.astravia/agent/skills"
	}
};
/** Efforts that mean "no thinking" are not a level Astravia can pick. */
const NO_THINKING = /* @__PURE__ */ new Set(["none", "off"]);
/** Magpie prices are USD per token; Astravia's are USD per million tokens. */
const PER_MILLION = 1e6;
function perMillion(price) {
	if (price === void 0) return void 0;
	const value = Number(price);
	return Number.isFinite(value) ? value * PER_MILLION : void 0;
}
function astraviaModel(model) {
	const levels = (model.efforts ?? []).filter((effort) => !NO_THINKING.has(effort));
	const entry = {
		id: model.id,
		name: model.name || model.id,
		input: model.images ? ["text", "image"] : ["text"],
		reasoning: levels.length > 0
	};
	if (levels.length > 0) entry.reasoningLevels = levels;
	if (model.context && model.context > 0) entry.contextWindow = model.context;
	if (model.output && model.output > 0) entry.maxTokens = model.context && model.context > 0 ? Math.min(model.output, model.context) : model.output;
	const input = perMillion(model.pricing?.prompt);
	const output = perMillion(model.pricing?.completion);
	if (input !== void 0 && output !== void 0) entry.cost = {
		input,
		output,
		cacheRead: perMillion(model.pricing?.input_cache_read) ?? 0,
		cacheWrite: perMillion(model.pricing?.input_cache_write) ?? 0
	};
	return entry;
}
/**
* The whole provider is written and restored as one unit, as PiG's plugin does:
* leaf-only writes would leave an empty provider behind after switching off.
* Routing groups (`auto/...`) are offered as models too, as Magpie's /v1/models lists them.
*/
function connect({ gateway, models = [], decisionModels = [] } = {}) {
	const entries = models.map(astraviaModel);
	const ids = new Set(entries.map((entry) => entry.id));
	for (const group of decisionModels) {
		if (!group.group || ids.has(group.id)) continue;
		ids.add(group.id);
		entries.push({
			id: group.id,
			name: group.name || group.id,
			input: ["text"],
			reasoning: false
		});
	}
	return { "providers.magpie": {
		source: "magpie",
		displayName: "Magpie",
		icon: "magpie",
		baseUrl: gateway?.v1,
		apiKey: gateway?.key,
		api: "openai-completions",
		headers: { "User-Agent": "Astravia" },
		models: entries
	} };
}
export { agent, astraviaModel, connect };

//# sourceMappingURL=index.js.map