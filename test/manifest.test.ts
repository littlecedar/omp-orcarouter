import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Manifest = {
	version: string;
	packageManager: string;
	devDependencies: Record<string, string>;
};

const pkg: Manifest = JSON.parse(
	readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
const marketplace: {
	metadata: { version: string };
	plugins: { version: string }[];
} = JSON.parse(
	readFileSync(
		new URL("../.omp-plugin/marketplace.json", import.meta.url),
		"utf8",
	),
);

describe("manifest", () => {
	test("the version agrees across package.json and both marketplace fields", () => {
		expect(pkg.version).toBe(marketplace.metadata.version);
		expect(pkg.version).toBe(marketplace.plugins[0]?.version);
	});

	test("packageManager tracks the Bun running the gates", () => {
		expect(pkg.packageManager).toBe(`bun@${Bun.version}`);
	});

	test("the omp devDependency is an exact version", () => {
		expect(pkg.devDependencies["@oh-my-pi/pi-coding-agent"]).toMatch(
			/^\d+\.\d+\.\d+$/,
		);
	});
});
