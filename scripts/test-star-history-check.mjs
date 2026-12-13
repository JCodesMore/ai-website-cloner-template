import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const workflowPath = new URL("../.github/workflows/star-history.yml", import.meta.url)
const workflow = readFileSync(workflowPath, "utf8")
const patterns = [...workflow.matchAll(/grep -Eq\s+'([^']+)'/g)].map((match) => match[1])
const starDataPattern = patterns.find((pattern) => pattern.includes("[0-9]") && pattern.includes("</text>"))

assert.ok(starDataPattern, "star-data grep pattern not found in star-history.yml")

const check = new RegExp(starDataPattern)

const cases = [
  {
    name: "chart with numeric star axis below 1K",
    svg: '<svg><text x="-7">8</text><text>jcodesmore/ai-website-cloner-template</text></svg>',
    expected: true,
  },
  {
    name: "chart with a K shorthand star axis",
    svg: '<svg><text x="-7">10K</text><text>jcodesmore/ai-website-cloner-template</text></svg>',
    expected: true,
  },
  {
    name: "empty chart with blank star axis",
    svg: '<svg><text x="-7"> </text><text>jcodesmore/ai-website-cloner-template</text></svg>',
    expected: false,
  },
]

for (const testCase of cases) {
  assert.equal(
    check.test(testCase.svg),
    testCase.expected,
    `${testCase.name}: expected star-data check to be ${testCase.expected}`,
  )
}
