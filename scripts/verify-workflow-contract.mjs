import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

export const EXPECTED_SCHEMA_DRAFT =
  'https://json-schema.org/draft/2020-12/schema';
export const EXPECTED_SCHEMA_ID =
  'https://flow.netdev.be/schemas/workflow-graph/v1.0.0.schema.json';
export const EXPECTED_SCHEMA_VERSION = '1.0.0';

export const SCHEMA_PATH = path.join(
  REPO_ROOT,
  'contracts',
  'workflow-graph.v1.0.0.schema.json'
);
export const TS_CONTRACT_PATH = path.join(
  REPO_ROOT,
  'packages',
  'fossflow-lib',
  'src',
  'contracts',
  'workflowGraph.ts'
);
export const FIXTURES_DIR = path.join(REPO_ROOT, 'contracts', 'fixtures');

const REQUIRED_DEFS = ['point', 'node', 'edge', 'viewport', 'metadata'];
const REQUIRED_ROOT_PROPS = [
  'schemaVersion',
  'id',
  'nodes',
  'edges',
  'viewport',
  'metadata'
];

const ROOT_KEYS = new Set([
  'schemaVersion',
  'id',
  'title',
  'description',
  'nodes',
  'edges',
  'viewport',
  'metadata'
]);
const POINT_KEYS = new Set(['x', 'y']);
const NODE_KEYS = new Set([
  'id',
  'type',
  'label',
  'position',
  'layer',
  'categories',
  'description',
  'icon',
  'statusBadges',
  'docsUrl',
  'data'
]);
const EDGE_KEYS = new Set([
  'id',
  'source',
  'target',
  'label',
  'kind',
  'style',
  'animated',
  'showArrow',
  'routeHint',
  'data'
]);
const VIEWPORT_KEYS = new Set(['x', 'y', 'zoom']);
const METADATA_KEYS = new Set([
  'sourceApp',
  'createdAt',
  'updatedAt',
  'author',
  'tags',
  'upstreamCommit'
]);

const EDGE_KINDS = new Set([
  'default',
  'success',
  'warning',
  'neutral',
  'error'
]);
const EDGE_STYLES = new Set(['SOLID', 'DOTTED', 'DASHED']);
const COMMIT_SHA_RE = /^[0-9a-f]{7,40}$/;
const ISO_DATE_TIME_RE =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-](\d{2}):(\d{2}))$/;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function isIsoDateTime(value) {
  const match = ISO_DATE_TIME_RE.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6]);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  if (hour > 23 || minute > 59 || second > 59) {
    return false;
  }

  if (match[8] !== undefined && match[9] !== undefined) {
    const tzHour = Number(match[8]);
    const tzMinute = Number(match[9]);
    if (tzHour > 23 || tzMinute > 59) {
      return false;
    }
  }

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return false;
  }

  return Number.isFinite(Date.parse(value));
}

function checkAdditionalProperties(obj, allowedKeys, basePath, issues) {
  for (const key of Object.keys(obj)) {
    if (!allowedKeys.has(key)) {
      issues.push({
        path: `${basePath}.${key}`,
        code: 'UNKNOWN_PROPERTY',
        message: `Unexpected property "${key}".`
      });
    }
  }
}

function validateString(value, fieldPath, issues, options = {}) {
  if (typeof value !== 'string') {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected a string.'
    });
    return false;
  }

  if (options.minLength !== undefined && value.length < options.minLength) {
    issues.push({
      path: fieldPath,
      code: 'MIN_LENGTH',
      message: `Expected length >= ${options.minLength}.`
    });
  }

  if (options.maxLength !== undefined && value.length > options.maxLength) {
    issues.push({
      path: fieldPath,
      code: 'MAX_LENGTH',
      message: `Expected length <= ${options.maxLength}.`
    });
  }

  if (options.pattern && !options.pattern.test(value)) {
    issues.push({
      path: fieldPath,
      code: 'PATTERN_MISMATCH',
      message: `Expected value to match ${options.patternLabel ?? options.pattern.source}.`
    });
  }

  if (options.enumValues && !options.enumValues.has(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_ENUM',
      message: `Expected one of: ${Array.from(options.enumValues).join(', ')}.`
    });
  }

  if (options.dateTime && !isIsoDateTime(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_DATE_TIME',
      message: 'Expected a valid ISO-8601 date-time string.'
    });
  }

  return true;
}

function validateStringArray(value, fieldPath, issues) {
  if (!Array.isArray(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected an array of strings.'
    });
    return;
  }

  for (let i = 0; i < value.length; i += 1) {
    if (typeof value[i] !== 'string') {
      issues.push({
        path: `${fieldPath}[${i}]`,
        code: 'INVALID_TYPE',
        message: 'Expected a string.'
      });
    }
  }
}

function validatePoint(value, fieldPath, issues) {
  if (!isPlainObject(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected a point object with numeric x and y.'
    });
    return;
  }

  checkAdditionalProperties(value, POINT_KEYS, fieldPath, issues);

  if (!isFiniteNumber(value.x)) {
    issues.push({
      path: `${fieldPath}.x`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!isFiniteNumber(value.y)) {
    issues.push({
      path: `${fieldPath}.y`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }
}

function validateNode(value, fieldPath, issues) {
  if (!isPlainObject(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected a node object.'
    });
    return null;
  }

  checkAdditionalProperties(value, NODE_KEYS, fieldPath, issues);

  let nodeId = null;
  if (!('id' in value)) {
    issues.push({
      path: `${fieldPath}.id`,
      code: 'REQUIRED',
      message: 'Missing required property "id".'
    });
  } else if (
    validateString(value.id, `${fieldPath}.id`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.id.length > 0
  ) {
    nodeId = value.id;
  }

  if (!('type' in value)) {
    issues.push({
      path: `${fieldPath}.type`,
      code: 'REQUIRED',
      message: 'Missing required property "type".'
    });
  } else {
    validateString(value.type, `${fieldPath}.type`, issues, {
      minLength: 1,
      maxLength: 64
    });
  }

  if (!('label' in value)) {
    issues.push({
      path: `${fieldPath}.label`,
      code: 'REQUIRED',
      message: 'Missing required property "label".'
    });
  } else {
    validateString(value.label, `${fieldPath}.label`, issues, {
      minLength: 1,
      maxLength: 200
    });
  }

  if (!('position' in value)) {
    issues.push({
      path: `${fieldPath}.position`,
      code: 'REQUIRED',
      message: 'Missing required property "position".'
    });
  } else {
    validatePoint(value.position, `${fieldPath}.position`, issues);
  }

  if ('layer' in value) {
    if (!isFiniteNumber(value.layer) || !Number.isInteger(value.layer)) {
      issues.push({
        path: `${fieldPath}.layer`,
        code: 'INVALID_TYPE',
        message: 'Expected an integer.'
      });
    } else if (value.layer < 1 || value.layer > 10) {
      issues.push({
        path: `${fieldPath}.layer`,
        code: 'OUT_OF_RANGE',
        message: 'Expected an integer between 1 and 10.'
      });
    }
  }

  if ('categories' in value) {
    validateStringArray(value.categories, `${fieldPath}.categories`, issues);
  }

  if ('description' in value) {
    validateString(value.description, `${fieldPath}.description`, issues, {
      maxLength: 2000
    });
  }

  if ('icon' in value) {
    validateString(value.icon, `${fieldPath}.icon`, issues, { maxLength: 128 });
  }

  if ('statusBadges' in value) {
    validateStringArray(value.statusBadges, `${fieldPath}.statusBadges`, issues);
  }

  if ('docsUrl' in value) {
    validateString(value.docsUrl, `${fieldPath}.docsUrl`, issues, {
      maxLength: 1024
    });
  }

  if ('data' in value && !isPlainObject(value.data)) {
    issues.push({
      path: `${fieldPath}.data`,
      code: 'INVALID_TYPE',
      message: 'Expected an object.'
    });
  }

  return nodeId;
}

function validateEdge(value, fieldPath, issues) {
  if (!isPlainObject(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected an edge object.'
    });
    return { id: null, source: null, target: null };
  }

  checkAdditionalProperties(value, EDGE_KEYS, fieldPath, issues);

  let edgeId = null;
  if (!('id' in value)) {
    issues.push({
      path: `${fieldPath}.id`,
      code: 'REQUIRED',
      message: 'Missing required property "id".'
    });
  } else if (
    validateString(value.id, `${fieldPath}.id`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.id.length > 0
  ) {
    edgeId = value.id;
  }

  let source = null;
  if (!('source' in value)) {
    issues.push({
      path: `${fieldPath}.source`,
      code: 'REQUIRED',
      message: 'Missing required property "source".'
    });
  } else if (
    validateString(value.source, `${fieldPath}.source`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.source.length > 0
  ) {
    source = value.source;
  }

  let target = null;
  if (!('target' in value)) {
    issues.push({
      path: `${fieldPath}.target`,
      code: 'REQUIRED',
      message: 'Missing required property "target".'
    });
  } else if (
    validateString(value.target, `${fieldPath}.target`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.target.length > 0
  ) {
    target = value.target;
  }

  if ('label' in value) {
    validateString(value.label, `${fieldPath}.label`, issues, {
      maxLength: 1000
    });
  }

  if ('kind' in value) {
    validateString(value.kind, `${fieldPath}.kind`, issues, {
      enumValues: EDGE_KINDS
    });
  }

  if ('style' in value) {
    validateString(value.style, `${fieldPath}.style`, issues, {
      enumValues: EDGE_STYLES
    });
  }

  if ('animated' in value && typeof value.animated !== 'boolean') {
    issues.push({
      path: `${fieldPath}.animated`,
      code: 'INVALID_TYPE',
      message: 'Expected a boolean.'
    });
  }

  if ('showArrow' in value && typeof value.showArrow !== 'boolean') {
    issues.push({
      path: `${fieldPath}.showArrow`,
      code: 'INVALID_TYPE',
      message: 'Expected a boolean.'
    });
  }

  if ('routeHint' in value) {
    validateString(value.routeHint, `${fieldPath}.routeHint`, issues, {
      maxLength: 64
    });
  }

  if ('data' in value && !isPlainObject(value.data)) {
    issues.push({
      path: `${fieldPath}.data`,
      code: 'INVALID_TYPE',
      message: 'Expected an object.'
    });
  }

  return { id: edgeId, source, target };
}

function validateViewport(value, fieldPath, issues) {
  if (!isPlainObject(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected a viewport object.'
    });
    return;
  }

  checkAdditionalProperties(value, VIEWPORT_KEYS, fieldPath, issues);

  if (!('x' in value)) {
    issues.push({
      path: `${fieldPath}.x`,
      code: 'REQUIRED',
      message: 'Missing required property "x".'
    });
  } else if (!isFiniteNumber(value.x)) {
    issues.push({
      path: `${fieldPath}.x`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!('y' in value)) {
    issues.push({
      path: `${fieldPath}.y`,
      code: 'REQUIRED',
      message: 'Missing required property "y".'
    });
  } else if (!isFiniteNumber(value.y)) {
    issues.push({
      path: `${fieldPath}.y`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!('zoom' in value)) {
    issues.push({
      path: `${fieldPath}.zoom`,
      code: 'REQUIRED',
      message: 'Missing required property "zoom".'
    });
  } else if (!isFiniteNumber(value.zoom)) {
    issues.push({
      path: `${fieldPath}.zoom`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  } else if (value.zoom <= 0 || value.zoom > 100) {
    issues.push({
      path: `${fieldPath}.zoom`,
      code: 'OUT_OF_RANGE',
      message: 'Expected zoom > 0 and <= 100.'
    });
  }
}

function validateMetadata(value, fieldPath, issues) {
  if (!isPlainObject(value)) {
    issues.push({
      path: fieldPath,
      code: 'INVALID_TYPE',
      message: 'Expected a metadata object.'
    });
    return;
  }

  checkAdditionalProperties(value, METADATA_KEYS, fieldPath, issues);

  if (!('sourceApp' in value)) {
    issues.push({
      path: `${fieldPath}.sourceApp`,
      code: 'REQUIRED',
      message: 'Missing required property "sourceApp".'
    });
  } else {
    validateString(value.sourceApp, `${fieldPath}.sourceApp`, issues, {
      minLength: 1,
      maxLength: 64
    });
  }

  if (!('createdAt' in value)) {
    issues.push({
      path: `${fieldPath}.createdAt`,
      code: 'REQUIRED',
      message: 'Missing required property "createdAt".'
    });
  } else {
    validateString(value.createdAt, `${fieldPath}.createdAt`, issues, {
      minLength: 10,
      maxLength: 64,
      dateTime: true
    });
  }

  if ('updatedAt' in value) {
    validateString(value.updatedAt, `${fieldPath}.updatedAt`, issues, {
      minLength: 10,
      maxLength: 64,
      dateTime: true
    });
  }

  if ('author' in value) {
    validateString(value.author, `${fieldPath}.author`, issues, {
      maxLength: 128
    });
  }

  if ('tags' in value) {
    validateStringArray(value.tags, `${fieldPath}.tags`, issues);
  }

  if ('upstreamCommit' in value) {
    validateString(value.upstreamCommit, `${fieldPath}.upstreamCommit`, issues, {
      pattern: COMMIT_SHA_RE,
      patternLabel: '^[0-9a-f]{7,40}$'
    });
  }
}

export function validateWorkflowGraph(input) {
  const issues = [];

  if (!isPlainObject(input)) {
    return {
      valid: false,
      issues: [
        {
          path: '$',
          code: 'INVALID_TYPE',
          message: 'Expected a workflow graph object.'
        }
      ]
    };
  }

  checkAdditionalProperties(input, ROOT_KEYS, '$', issues);

  if (!('schemaVersion' in input)) {
    issues.push({
      path: '$.schemaVersion',
      code: 'REQUIRED',
      message: 'Missing required property "schemaVersion".'
    });
  } else if (input.schemaVersion !== EXPECTED_SCHEMA_VERSION) {
    issues.push({
      path: '$.schemaVersion',
      code: 'VERSION_MISMATCH',
      message: `Expected schemaVersion "${EXPECTED_SCHEMA_VERSION}".`
    });
  }

  if (!('id' in input)) {
    issues.push({
      path: '$.id',
      code: 'REQUIRED',
      message: 'Missing required property "id".'
    });
  } else {
    validateString(input.id, '$.id', issues, {
      minLength: 1,
      maxLength: 128
    });
  }

  if ('title' in input) {
    validateString(input.title, '$.title', issues, { maxLength: 200 });
  }

  if ('description' in input) {
    validateString(input.description, '$.description', issues, {
      maxLength: 2000
    });
  }

  const nodeIds = new Set();
  if (!('nodes' in input)) {
    issues.push({
      path: '$.nodes',
      code: 'REQUIRED',
      message: 'Missing required property "nodes".'
    });
  } else if (!Array.isArray(input.nodes)) {
    issues.push({
      path: '$.nodes',
      code: 'INVALID_TYPE',
      message: 'Expected an array of nodes.'
    });
  } else {
    for (let i = 0; i < input.nodes.length; i += 1) {
      const nodeId = validateNode(input.nodes[i], `$.nodes[${i}]`, issues);
      if (nodeId !== null) {
        if (nodeIds.has(nodeId)) {
          issues.push({
            path: `$.nodes[${i}].id`,
            code: 'DUPLICATE_ID',
            message: `Duplicate node id "${nodeId}".`
          });
        } else {
          nodeIds.add(nodeId);
        }
      }
    }
  }

  const edgeIds = new Set();
  if (!('edges' in input)) {
    issues.push({
      path: '$.edges',
      code: 'REQUIRED',
      message: 'Missing required property "edges".'
    });
  } else if (!Array.isArray(input.edges)) {
    issues.push({
      path: '$.edges',
      code: 'INVALID_TYPE',
      message: 'Expected an array of edges.'
    });
  } else {
    for (let i = 0; i < input.edges.length; i += 1) {
      const { id, source, target } = validateEdge(
        input.edges[i],
        `$.edges[${i}]`,
        issues
      );
      if (id !== null) {
        if (edgeIds.has(id)) {
          issues.push({
            path: `$.edges[${i}].id`,
            code: 'DUPLICATE_ID',
            message: `Duplicate edge id "${id}".`
          });
        } else {
          edgeIds.add(id);
        }
      }
      if (source !== null && !nodeIds.has(source)) {
        issues.push({
          path: `$.edges[${i}].source`,
          code: 'DANGLING_EDGE',
          message: `Edge source "${source}" does not match any node id.`
        });
      }
      if (target !== null && !nodeIds.has(target)) {
        issues.push({
          path: `$.edges[${i}].target`,
          code: 'DANGLING_EDGE',
          message: `Edge target "${target}" does not match any node id.`
        });
      }
    }
  }

  if (!('viewport' in input)) {
    issues.push({
      path: '$.viewport',
      code: 'REQUIRED',
      message: 'Missing required property "viewport".'
    });
  } else {
    validateViewport(input.viewport, '$.viewport', issues);
  }

  if (!('metadata' in input)) {
    issues.push({
      path: '$.metadata',
      code: 'REQUIRED',
      message: 'Missing required property "metadata".'
    });
  } else {
    validateMetadata(input.metadata, '$.metadata', issues);
  }

  return {
    valid: issues.length === 0,
    issues
  };
}

export function extractTsContractConstants(tsSource) {
  const versionMatch =
    /export\s+const\s+WORKFLOW_GRAPH_SCHEMA_VERSION\s*=\s*['"]([^'"]+)['"]\s+as\s+const/.exec(
      tsSource
    );
  const idMatch =
    /export\s+const\s+WORKFLOW_GRAPH_SCHEMA_ID\s*=\s*['"]([^'"]+)['"]\s+as\s+const/.exec(
      tsSource
    );
  const shaMatch =
    /export\s+const\s+WORKFLOW_GRAPH_SCHEMA_SHA256\s*=\s*['"]([0-9a-f]{64})['"]\s+as\s+const/.exec(
      tsSource
    );

  return {
    schemaVersion: versionMatch ? versionMatch[1] : null,
    schemaId: idMatch ? idMatch[1] : null,
    schemaSha256: shaMatch ? shaMatch[1] : null
  };
}

export function verifyContract() {
  const schemaBytes = fs.readFileSync(SCHEMA_PATH);
  const schemaSha256 = crypto
    .createHash('sha256')
    .update(schemaBytes)
    .digest('hex');

  const schema = JSON.parse(schemaBytes.toString('utf8'));
  const errors = [];

  if (schema.$schema !== EXPECTED_SCHEMA_DRAFT) {
    errors.push(
      `Schema $schema mismatch: expected "${EXPECTED_SCHEMA_DRAFT}", got "${schema.$schema}".`
    );
  }
  if (schema.$id !== EXPECTED_SCHEMA_ID) {
    errors.push(
      `Schema $id mismatch: expected "${EXPECTED_SCHEMA_ID}", got "${schema.$id}".`
    );
  }
  if (schema.type !== 'object') {
    errors.push(`Schema root type must be "object", got "${schema.type}".`);
  }
  if (schema.additionalProperties !== false) {
    errors.push('Schema root additionalProperties must be false.');
  }
  if (schema.properties?.schemaVersion?.const !== EXPECTED_SCHEMA_VERSION) {
    errors.push(
      `Schema schemaVersion.const mismatch: expected "${EXPECTED_SCHEMA_VERSION}", got "${schema.properties?.schemaVersion?.const}".`
    );
  }
  for (const prop of REQUIRED_ROOT_PROPS) {
    if (!Array.isArray(schema.required) || !schema.required.includes(prop)) {
      errors.push(`Schema root required array missing "${prop}".`);
    }
  }
  for (const defName of REQUIRED_DEFS) {
    const def = schema.$defs?.[defName];
    if (!isPlainObject(def)) {
      errors.push(`Schema missing required $defs.${defName}.`);
    } else if (def.additionalProperties !== false) {
      errors.push(`Schema $defs.${defName}.additionalProperties must be false.`);
    }
  }

  const tsSource = fs.readFileSync(TS_CONTRACT_PATH, 'utf8');
  const tsConstants = extractTsContractConstants(tsSource);

  if (tsConstants.schemaVersion !== EXPECTED_SCHEMA_VERSION) {
    errors.push(
      `TS WORKFLOW_GRAPH_SCHEMA_VERSION drift: expected "${EXPECTED_SCHEMA_VERSION}", got "${tsConstants.schemaVersion}".`
    );
  }
  if (tsConstants.schemaId !== schema.$id) {
    errors.push(
      `TS WORKFLOW_GRAPH_SCHEMA_ID drift: expected "${schema.$id}", got "${tsConstants.schemaId}".`
    );
  }
  if (tsConstants.schemaSha256 !== schemaSha256) {
    errors.push(
      `TS WORKFLOW_GRAPH_SCHEMA_SHA256 drift: expected "${schemaSha256}", got "${tsConstants.schemaSha256}".`
    );
  }

  const fixtureExpectations = [
    { file: 'valid-graph.json', expectValid: true },
    { file: 'invalid-malformed-node.json', expectValid: false },
    { file: 'invalid-unknown-field.json', expectValid: false },
    { file: 'invalid-version-skew.json', expectValid: false }
  ];

  for (const fixture of fixtureExpectations) {
    const fixturePath = path.join(FIXTURES_DIR, fixture.file);
    const data = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
    const result = validateWorkflowGraph(data);
    if (result.valid !== fixture.expectValid) {
      errors.push(
        `Fixture "${fixture.file}" expected valid=${fixture.expectValid}, got valid=${result.valid}: ${JSON.stringify(result.issues)}`
      );
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Workflow contract verification failed:\n- ${errors.join('\n- ')}`
    );
  }

  return {
    schemaVersion: EXPECTED_SCHEMA_VERSION,
    schemaId: schema.$id,
    schemaSha256,
    fixturesChecked: fixtureExpectations.length,
    status: 'ok'
  };
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
) {
  const jsonOutput = process.argv.includes('--json');
  try {
    const summary = verifyContract();
    if (jsonOutput) {
      console.log(JSON.stringify(summary));
    } else {
      console.log(
        `Workflow contract verified: v${summary.schemaVersion} (${summary.schemaSha256}) — ${summary.fixturesChecked} fixtures checked.`
      );
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
