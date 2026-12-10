import assert from "assert";
import configs from "../rollup.config.js";

it("rollup.config.js loads on the running Node version and defines the plain and minified UMD builds", () => {
  assert.deepStrictEqual(configs.map(c => c.output.file), ["dist/d3-octree.js", "dist/d3-octree.min.js"]);
});
