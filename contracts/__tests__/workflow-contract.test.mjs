import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  EXPECTED_SCHEMA_ID,
  EXPECTED_SCHEMA_VERSION,
  FIXTURES_DIR,
  SCHEMA_PATH,
  TS_CONTRACT_PATH,
  extractTsContractConstants,
  validateWorkflowGraph
} from '../../scripts/verify-workflow-contract.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadFixture(name) {
  return JSON.parse(fs.readFileSync(path.join(FIXTURES_DIR, name), 'utf8'));
}

describe('Aether Workflow Graph Contract v1.0.0', () => {
  it('accepts the canonical valid fixture', () => {
    const graph = loadFixture('valid-graph.json');
    const result = validateWorkflowGraph(graph);
    assert.equal(result.valid, true, JSON.stringify(result.issues));
    assert.equal(result.issues.length, 0);
  });

  it('rejects the malformed node fixture', () => {
    const graph = loadFixture('invalid-malformed-node.json');
    const result = validateWorkflowGraph(graph);
    assert.equal(result.valid, false);
    assert.ok(result.issues.some((i) => i.path === '$.nodes[0].label'));
    assert.ok(result.issues.some((i) => i.path === '$.nodes[0].position'));
    assert.ok(result.issues.some((i) => i.path === '$.nodes[1].position.x'));
  });

  it('rejects the unknown field fixture', () => {
    const graph = loadFixture('invalid-unknown-field.json');
    const result = validateWorkflowGraph(graph);
    assert.equal(result.valid, false);
    assert.ok(result.issues.some((i) => i.code === 'UNKNOWN_PROPERTY'));
  });

  it('rejects the version skew fixture', () => {
    const graph = loadFixture('invalid-version-skew.json');
    const result = validateWorkflowGraph(graph);
    assert.equal(result.valid, false);
    assert.ok(
      result.issues.some(
        (i) => i.path === '$.schemaVersion' && i.code === 'VERSION_MISMATCH'
      )
    );
  });

  it('rejects unknown fields at root, node, edge, viewport, and metadata', () => {
    const base = loadFixture('valid-graph.json');

    const withRoot = { ...base, extraRoot: 1 };
    assert.ok(
      validateWorkflowGraph(withRoot).issues.some(
        (i) => i.path === '$.extraRoot' && i.code === 'UNKNOWN_PROPERTY'
      )
    );

    const withNode = structuredClone(base);
    withNode.nodes[0].extraNode = 'nope';
    assert.ok(
      validateWorkflowGraph(withNode).issues.some(
        (i) => i.path === '$.nodes[0].extraNode' && i.code === 'UNKNOWN_PROPERTY'
      )
    );

    const withEdge = structuredClone(base);
    withEdge.edges[0].extraEdge = true;
    assert.ok(
      validateWorkflowGraph(withEdge).issues.some(
        (i) => i.path === '$.edges[0].extraEdge' && i.code === 'UNKNOWN_PROPERTY'
      )
    );

    const withViewport = structuredClone(base);
    withViewport.viewport.extraViewport = 42;
    assert.ok(
      validateWorkflowGraph(withViewport).issues.some(
        (i) =>
          i.path === '$.viewport.extraViewport' && i.code === 'UNKNOWN_PROPERTY'
      )
    );

    const withMetadata = structuredClone(base);
    withMetadata.metadata.extraMeta = 'bad';
    assert.ok(
      validateWorkflowGraph(withMetadata).issues.some(
        (i) =>
          i.path === '$.metadata.extraMeta' && i.code === 'UNKNOWN_PROPERTY'
      )
    );
  });

  it('rejects version skew values 2.0.0, 0.9.0, and missing schemaVersion', () => {
    const base = loadFixture('valid-graph.json');

    for (const badVersion of ['2.0.0', '0.9.0']) {
      const candidate = { ...base, schemaVersion: badVersion };
      const result = validateWorkflowGraph(candidate);
      assert.equal(result.valid, false);
      assert.ok(
        result.issues.some(
          (i) => i.path === '$.schemaVersion' && i.code === 'VERSION_MISMATCH'
        )
      );
    }

    const missing = { ...base };
    delete missing.schemaVersion;
    const missingResult = validateWorkflowGraph(missing);
    assert.equal(missingResult.valid, false);
    assert.ok(
      missingResult.issues.some(
        (i) => i.path === '$.schemaVersion' && i.code === 'REQUIRED'
      )
    );
  });

  it('rejects dangling edges when source or target node does not exist', () => {
    const missingSource = loadFixture('valid-graph.json');
    missingSource.edges[0].source = 'non-existent-source';
    const srcResult = validateWorkflowGraph(missingSource);
    assert.equal(srcResult.valid, false);
    assert.ok(
      srcResult.issues.some(
        (i) => i.path === '$.edges[0].source' && i.code === 'DANGLING_EDGE'
      )
    );

    const missingTarget = loadFixture('valid-graph.json');
    missingTarget.edges[0].target = 'non-existent-target';
    const tgtResult = validateWorkflowGraph(missingTarget);
    assert.equal(tgtResult.valid, false);
    assert.ok(
      tgtResult.issues.some(
        (i) => i.path === '$.edges[0].target' && i.code === 'DANGLING_EDGE'
      )
    );
  });

  it('rejects duplicate node IDs and duplicate edge IDs', () => {
    const dupNode = loadFixture('valid-graph.json');
    dupNode.nodes.push({ ...dupNode.nodes[0] });
    const nodeResult = validateWorkflowGraph(dupNode);
    assert.equal(nodeResult.valid, false);
    assert.ok(
      nodeResult.issues.some(
        (i) => i.path === '$.nodes[2].id' && i.code === 'DUPLICATE_ID'
      )
    );

    const dupEdge = loadFixture('valid-graph.json');
    dupEdge.edges.push({ ...dupEdge.edges[0] });
    const edgeResult = validateWorkflowGraph(dupEdge);
    assert.equal(edgeResult.valid, false);
    assert.ok(
      edgeResult.issues.some(
        (i) => i.path === '$.edges[1].id' && i.code === 'DUPLICATE_ID'
      )
    );
  });

  it('rejects invalid viewport zoom (<= 0 or > 100 or non-finite)', () => {
    const base = loadFixture('valid-graph.json');

    for (const badZoom of [0, -1, 100.01, Number.NaN, Number.POSITIVE_INFINITY]) {
      const candidate = structuredClone(base);
      candidate.viewport.zoom = badZoom;
      const result = validateWorkflowGraph(candidate);
      assert.equal(result.valid, false, `Expected zoom=${badZoom} to fail`);
      assert.ok(result.issues.some((i) => i.path === '$.viewport.zoom'));
    }
  });

  it('rejects malformed nodes and invalid layer/date/commit values', () => {
    const badLayer = loadFixture('valid-graph.json');
    badLayer.nodes[0].layer = 1.5;
    assert.equal(validateWorkflowGraph(badLayer).valid, false);

    const layerTooHigh = loadFixture('valid-graph.json');
    layerTooHigh.nodes[0].layer = 11;
    assert.equal(validateWorkflowGraph(layerTooHigh).valid, false);

    const badDate = loadFixture('valid-graph.json');
    badDate.metadata.createdAt = '2026-13-40T99:00:00Z';
    assert.equal(validateWorkflowGraph(badDate).valid, false);

    const badCommit = loadFixture('valid-graph.json');
    badCommit.metadata.upstreamCommit = 'NOT-A-SHA';
    assert.equal(validateWorkflowGraph(badCommit).valid, false);
  });

  it('enforces exact schema SHA-256, version, and ID parity with workflowGraph.ts', () => {
    const schemaBytes = fs.readFileSync(SCHEMA_PATH);
    const expectedSha = crypto
      .createHash('sha256')
      .update(schemaBytes)
      .digest('hex');

    const tsSource = fs.readFileSync(TS_CONTRACT_PATH, 'utf8');
    const tsConstants = extractTsContractConstants(tsSource);

    assert.equal(tsConstants.schemaVersion, EXPECTED_SCHEMA_VERSION);
    assert.equal(tsConstants.schemaId, EXPECTED_SCHEMA_ID);
    assert.equal(tsConstants.schemaSha256, expectedSha);
  });

  it('resolves test file relative to contracts/__tests__', () => {
    assert.equal(path.basename(__dirname), '__tests__');
  });
});
