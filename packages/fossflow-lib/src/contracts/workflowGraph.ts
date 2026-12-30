import type {
  Connector,
  ConnectorStyle,
  Model,
  ModelItem,
  View,
  ViewItem
} from '../types/model';

export const WORKFLOW_GRAPH_SCHEMA_VERSION = '1.0.0' as const;
export const WORKFLOW_GRAPH_SCHEMA_ID =
  'https://flow.netdev.be/schemas/workflow-graph/v1.0.0.schema.json' as const;
export const WORKFLOW_GRAPH_SCHEMA_SHA256 =
  'e05a2aba4009fb66803d389be2a443e7b676bc82d7f17166b3793e9a7fb445b9' as const;

export type WorkflowEdgeKindV1 =
  | 'default'
  | 'success'
  | 'warning'
  | 'neutral'
  | 'error';

export type WorkflowEdgeStyleV1 = 'SOLID' | 'DOTTED' | 'DASHED';

export interface WorkflowPointV1 {
  x: number;
  y: number;
}

export interface WorkflowNodeV1 {
  id: string;
  type: string;
  label: string;
  position: WorkflowPointV1;
  layer?: number;
  categories?: string[];
  description?: string;
  icon?: string;
  statusBadges?: string[];
  docsUrl?: string;
  data?: Record<string, unknown>;
}

export interface WorkflowEdgeV1 {
  id: string;
  source: string;
  target: string;
  label?: string;
  kind?: WorkflowEdgeKindV1;
  style?: WorkflowEdgeStyleV1;
  animated?: boolean;
  showArrow?: boolean;
  routeHint?: string;
  data?: Record<string, unknown>;
}

export interface WorkflowViewportV1 {
  x: number;
  y: number;
  zoom: number;
}

export interface WorkflowMetadataV1 {
  sourceApp: string;
  createdAt: string;
  updatedAt?: string;
  author?: string;
  tags?: string[];
  upstreamCommit?: string;
}

export interface WorkflowGraphV1 {
  schemaVersion: typeof WORKFLOW_GRAPH_SCHEMA_VERSION;
  id: string;
  title?: string;
  description?: string;
  nodes: WorkflowNodeV1[];
  edges: WorkflowEdgeV1[];
  viewport: WorkflowViewportV1;
  metadata: WorkflowMetadataV1;
}

export interface ValidationIssue {
  path: string;
  code: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export interface FossflowToWorkflowGraphOptions {
  viewId?: string;
  id?: string;
  sourceApp?: string;
  createdAt?: string;
  viewport?: WorkflowViewportV1;
}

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

const EDGE_KINDS = new Set<string>([
  'default',
  'success',
  'warning',
  'neutral',
  'error'
]);

const EDGE_STYLES = new Set<string>(['SOLID', 'DOTTED', 'DASHED']);

const COMMIT_SHA_RE = /^[0-9a-f]{7,40}$/;

const ISO_DATE_TIME_RE =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-](\d{2}):(\d{2}))$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isIsoDateTime(value: string): boolean {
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

function checkAdditionalProperties(
  obj: Record<string, unknown>,
  allowedKeys: Set<string>,
  basePath: string,
  issues: ValidationIssue[]
): void {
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

function validateString(
  value: unknown,
  path: string,
  issues: ValidationIssue[],
  options: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    patternLabel?: string;
    enumValues?: Set<string>;
    dateTime?: boolean;
  } = {}
): value is string {
  if (typeof value !== 'string') {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected a string.'
    });
    return false;
  }

  if (options.minLength !== undefined && value.length < options.minLength) {
    issues.push({
      path,
      code: 'MIN_LENGTH',
      message: `Expected length >= ${options.minLength}.`
    });
  }

  if (options.maxLength !== undefined && value.length > options.maxLength) {
    issues.push({
      path,
      code: 'MAX_LENGTH',
      message: `Expected length <= ${options.maxLength}.`
    });
  }

  if (options.pattern && !options.pattern.test(value)) {
    issues.push({
      path,
      code: 'PATTERN_MISMATCH',
      message: `Expected value to match ${options.patternLabel ?? options.pattern.source}.`
    });
  }

  if (options.enumValues && !options.enumValues.has(value)) {
    issues.push({
      path,
      code: 'INVALID_ENUM',
      message: `Expected one of: ${Array.from(options.enumValues).join(', ')}.`
    });
  }

  if (options.dateTime && !isIsoDateTime(value)) {
    issues.push({
      path,
      code: 'INVALID_DATE_TIME',
      message: 'Expected a valid ISO-8601 date-time string.'
    });
  }

  return true;
}

function validateStringArray(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): void {
  if (!Array.isArray(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected an array of strings.'
    });
    return;
  }

  for (let i = 0; i < value.length; i += 1) {
    if (typeof value[i] !== 'string') {
      issues.push({
        path: `${path}[${i}]`,
        code: 'INVALID_TYPE',
        message: 'Expected a string.'
      });
    }
  }
}

function validatePoint(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): void {
  if (!isPlainObject(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected a point object with numeric x and y.'
    });
    return;
  }

  checkAdditionalProperties(value, POINT_KEYS, path, issues);

  if (!isFiniteNumber(value.x)) {
    issues.push({
      path: `${path}.x`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!isFiniteNumber(value.y)) {
    issues.push({
      path: `${path}.y`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }
}

function validateNode(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): string | null {
  if (!isPlainObject(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected a node object.'
    });
    return null;
  }

  checkAdditionalProperties(value, NODE_KEYS, path, issues);

  let nodeId: string | null = null;
  if (!('id' in value)) {
    issues.push({
      path: `${path}.id`,
      code: 'REQUIRED',
      message: 'Missing required property "id".'
    });
  } else if (
    validateString(value.id, `${path}.id`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.id.length > 0
  ) {
    nodeId = value.id;
  }

  if (!('type' in value)) {
    issues.push({
      path: `${path}.type`,
      code: 'REQUIRED',
      message: 'Missing required property "type".'
    });
  } else {
    validateString(value.type, `${path}.type`, issues, {
      minLength: 1,
      maxLength: 64
    });
  }

  if (!('label' in value)) {
    issues.push({
      path: `${path}.label`,
      code: 'REQUIRED',
      message: 'Missing required property "label".'
    });
  } else {
    validateString(value.label, `${path}.label`, issues, {
      minLength: 1,
      maxLength: 200
    });
  }

  if (!('position' in value)) {
    issues.push({
      path: `${path}.position`,
      code: 'REQUIRED',
      message: 'Missing required property "position".'
    });
  } else {
    validatePoint(value.position, `${path}.position`, issues);
  }

  if ('layer' in value) {
    if (!isFiniteNumber(value.layer) || !Number.isInteger(value.layer)) {
      issues.push({
        path: `${path}.layer`,
        code: 'INVALID_TYPE',
        message: 'Expected an integer.'
      });
    } else if (value.layer < 1 || value.layer > 10) {
      issues.push({
        path: `${path}.layer`,
        code: 'OUT_OF_RANGE',
        message: 'Expected an integer between 1 and 10.'
      });
    }
  }

  if ('categories' in value) {
    validateStringArray(value.categories, `${path}.categories`, issues);
  }

  if ('description' in value) {
    validateString(value.description, `${path}.description`, issues, {
      maxLength: 2000
    });
  }

  if ('icon' in value) {
    validateString(value.icon, `${path}.icon`, issues, { maxLength: 128 });
  }

  if ('statusBadges' in value) {
    validateStringArray(value.statusBadges, `${path}.statusBadges`, issues);
  }

  if ('docsUrl' in value) {
    validateString(value.docsUrl, `${path}.docsUrl`, issues, {
      maxLength: 1024
    });
  }

  if ('data' in value && !isPlainObject(value.data)) {
    issues.push({
      path: `${path}.data`,
      code: 'INVALID_TYPE',
      message: 'Expected an object.'
    });
  }

  return nodeId;
}

function validateEdge(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): { id: string | null; source: string | null; target: string | null } {
  if (!isPlainObject(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected an edge object.'
    });
    return { id: null, source: null, target: null };
  }

  checkAdditionalProperties(value, EDGE_KEYS, path, issues);

  let edgeId: string | null = null;
  if (!('id' in value)) {
    issues.push({
      path: `${path}.id`,
      code: 'REQUIRED',
      message: 'Missing required property "id".'
    });
  } else if (
    validateString(value.id, `${path}.id`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.id.length > 0
  ) {
    edgeId = value.id;
  }

  let source: string | null = null;
  if (!('source' in value)) {
    issues.push({
      path: `${path}.source`,
      code: 'REQUIRED',
      message: 'Missing required property "source".'
    });
  } else if (
    validateString(value.source, `${path}.source`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.source.length > 0
  ) {
    source = value.source;
  }

  let target: string | null = null;
  if (!('target' in value)) {
    issues.push({
      path: `${path}.target`,
      code: 'REQUIRED',
      message: 'Missing required property "target".'
    });
  } else if (
    validateString(value.target, `${path}.target`, issues, {
      minLength: 1,
      maxLength: 128
    }) &&
    value.target.length > 0
  ) {
    target = value.target;
  }

  if ('label' in value) {
    validateString(value.label, `${path}.label`, issues, { maxLength: 1000 });
  }

  if ('kind' in value) {
    validateString(value.kind, `${path}.kind`, issues, {
      enumValues: EDGE_KINDS
    });
  }

  if ('style' in value) {
    validateString(value.style, `${path}.style`, issues, {
      enumValues: EDGE_STYLES
    });
  }

  if ('animated' in value && typeof value.animated !== 'boolean') {
    issues.push({
      path: `${path}.animated`,
      code: 'INVALID_TYPE',
      message: 'Expected a boolean.'
    });
  }

  if ('showArrow' in value && typeof value.showArrow !== 'boolean') {
    issues.push({
      path: `${path}.showArrow`,
      code: 'INVALID_TYPE',
      message: 'Expected a boolean.'
    });
  }

  if ('routeHint' in value) {
    validateString(value.routeHint, `${path}.routeHint`, issues, {
      maxLength: 64
    });
  }

  if ('data' in value && !isPlainObject(value.data)) {
    issues.push({
      path: `${path}.data`,
      code: 'INVALID_TYPE',
      message: 'Expected an object.'
    });
  }

  return { id: edgeId, source, target };
}

function validateViewport(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): void {
  if (!isPlainObject(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected a viewport object.'
    });
    return;
  }

  checkAdditionalProperties(value, VIEWPORT_KEYS, path, issues);

  if (!('x' in value)) {
    issues.push({
      path: `${path}.x`,
      code: 'REQUIRED',
      message: 'Missing required property "x".'
    });
  } else if (!isFiniteNumber(value.x)) {
    issues.push({
      path: `${path}.x`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!('y' in value)) {
    issues.push({
      path: `${path}.y`,
      code: 'REQUIRED',
      message: 'Missing required property "y".'
    });
  } else if (!isFiniteNumber(value.y)) {
    issues.push({
      path: `${path}.y`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  }

  if (!('zoom' in value)) {
    issues.push({
      path: `${path}.zoom`,
      code: 'REQUIRED',
      message: 'Missing required property "zoom".'
    });
  } else if (!isFiniteNumber(value.zoom)) {
    issues.push({
      path: `${path}.zoom`,
      code: 'INVALID_TYPE',
      message: 'Expected a finite number.'
    });
  } else if (value.zoom <= 0 || value.zoom > 100) {
    issues.push({
      path: `${path}.zoom`,
      code: 'OUT_OF_RANGE',
      message: 'Expected zoom > 0 and <= 100.'
    });
  }
}

function validateMetadata(
  value: unknown,
  path: string,
  issues: ValidationIssue[]
): void {
  if (!isPlainObject(value)) {
    issues.push({
      path,
      code: 'INVALID_TYPE',
      message: 'Expected a metadata object.'
    });
    return;
  }

  checkAdditionalProperties(value, METADATA_KEYS, path, issues);

  if (!('sourceApp' in value)) {
    issues.push({
      path: `${path}.sourceApp`,
      code: 'REQUIRED',
      message: 'Missing required property "sourceApp".'
    });
  } else {
    validateString(value.sourceApp, `${path}.sourceApp`, issues, {
      minLength: 1,
      maxLength: 64
    });
  }

  if (!('createdAt' in value)) {
    issues.push({
      path: `${path}.createdAt`,
      code: 'REQUIRED',
      message: 'Missing required property "createdAt".'
    });
  } else {
    validateString(value.createdAt, `${path}.createdAt`, issues, {
      minLength: 10,
      maxLength: 64,
      dateTime: true
    });
  }

  if ('updatedAt' in value) {
    validateString(value.updatedAt, `${path}.updatedAt`, issues, {
      minLength: 10,
      maxLength: 64,
      dateTime: true
    });
  }

  if ('author' in value) {
    validateString(value.author, `${path}.author`, issues, { maxLength: 128 });
  }

  if ('tags' in value) {
    validateStringArray(value.tags, `${path}.tags`, issues);
  }

  if ('upstreamCommit' in value) {
    validateString(value.upstreamCommit, `${path}.upstreamCommit`, issues, {
      pattern: COMMIT_SHA_RE,
      patternLabel: '^[0-9a-f]{7,40}$'
    });
  }
}

export function validateWorkflowGraph(input: unknown): ValidationResult {
  const issues: ValidationIssue[] = [];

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
  } else if (input.schemaVersion !== WORKFLOW_GRAPH_SCHEMA_VERSION) {
    issues.push({
      path: '$.schemaVersion',
      code: 'VERSION_MISMATCH',
      message: `Expected schemaVersion "${WORKFLOW_GRAPH_SCHEMA_VERSION}".`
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

  const nodeIds = new Set<string>();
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

  const edgeIds = new Set<string>();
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

export function isWorkflowGraphV1(input: unknown): input is WorkflowGraphV1 {
  return validateWorkflowGraph(input).valid;
}

export function fossflowModelToWorkflowGraph(
  model: Model,
  options: FossflowToWorkflowGraphOptions = {}
): WorkflowGraphV1 {
  const view: View | undefined = options.viewId
    ? model.views.find((candidate) => candidate.id === options.viewId)
    : model.views[0];

  const itemsById = new Map<string, ModelItem>();
  for (const item of model.items) {
    itemsById.set(item.id, item);
  }

  const nodes: WorkflowNodeV1[] = [];
  const nodeIds = new Set<string>();

  for (const viewItem of view?.items ?? []) {
    if (nodeIds.has(viewItem.id)) {
      continue;
    }
    nodeIds.add(viewItem.id);

    const item = itemsById.get(viewItem.id);
    const node: WorkflowNodeV1 = {
      id: viewItem.id,
      type: 'fossflow-item',
      label: (item?.name || viewItem.id).slice(0, 200),
      position: {
        x: viewItem.tile.x,
        y: viewItem.tile.y
      }
    };

    if (item?.description !== undefined) {
      node.description = item.description.slice(0, 2000);
    }
    if (item?.icon !== undefined) {
      node.icon = item.icon.slice(0, 128);
    }
    if (viewItem.labelHeight !== undefined) {
      node.data = { labelHeight: viewItem.labelHeight };
    }

    nodes.push(node);
  }

  const edges: WorkflowEdgeV1[] = [];
  const edgeIds = new Set<string>();

  for (const connector of view?.connectors ?? []) {
    if (edgeIds.has(connector.id)) {
      continue;
    }

    const itemRefs = connector.anchors
      .map((anchor) => anchor.ref.item)
      .filter((itemId): itemId is string => typeof itemId === 'string');

    if (itemRefs.length < 2) {
      continue;
    }

    const source = itemRefs[0];
    const target = itemRefs[itemRefs.length - 1];
    if (!nodeIds.has(source) || !nodeIds.has(target)) {
      continue;
    }

    edgeIds.add(connector.id);

    const edge: WorkflowEdgeV1 = {
      id: connector.id,
      source,
      target
    };

    const label =
      connector.description ??
      connector.labels?.[0]?.text ??
      connector.startLabel ??
      connector.endLabel;
    if (label !== undefined) {
      edge.label = label.slice(0, 1000);
    }

    if (connector.style && EDGE_STYLES.has(connector.style)) {
      edge.style = connector.style as WorkflowEdgeStyleV1;
    }

    if (connector.showArrow !== undefined) {
      edge.showArrow = connector.showArrow;
    }

    const data: Record<string, unknown> = {};
    if (connector.color !== undefined) {
      data.color = connector.color;
    }
    if (connector.customColor !== undefined) {
      data.customColor = connector.customColor;
    }
    if (connector.width !== undefined) {
      data.width = connector.width;
    }
    if (connector.lineType !== undefined) {
      data.lineType = connector.lineType;
    }
    if (Object.keys(data).length > 0) {
      edge.data = data;
    }

    edges.push(edge);
  }

  const graphId = (options.id ?? view?.id ?? model.title ?? 'fossflow-model')
    .trim()
    .slice(0, 128);

  const graph: WorkflowGraphV1 = {
    schemaVersion: WORKFLOW_GRAPH_SCHEMA_VERSION,
    id: graphId.length > 0 ? graphId : 'fossflow-model',
    nodes,
    edges,
    viewport: options.viewport ?? { x: 0, y: 0, zoom: 1 },
    metadata: {
      sourceApp: (options.sourceApp ?? 'aetherflow').slice(0, 64),
      createdAt:
        options.createdAt ?? view?.lastUpdated ?? new Date().toISOString()
    }
  };

  if (model.title !== undefined) {
    graph.title = model.title.slice(0, 200);
  }
  if (model.description !== undefined) {
    graph.description = model.description.slice(0, 2000);
  }
  if (view?.lastUpdated !== undefined) {
    graph.metadata.updatedAt = view.lastUpdated;
  }

  return graph;
}

export function workflowGraphToFossflowModel(graph: WorkflowGraphV1): Model {
  const items: ModelItem[] = graph.nodes.map((node) => {
    const item: ModelItem = {
      id: node.id,
      name: node.label.slice(0, 100)
    };
    if (node.description !== undefined) {
      item.description = node.description.slice(0, 1000);
    }
    if (node.icon !== undefined) {
      item.icon = node.icon;
    }
    return item;
  });

  const viewItems: ViewItem[] = graph.nodes.map((node) => {
    const viewItem: ViewItem = {
      id: node.id,
      tile: {
        x: node.position.x,
        y: node.position.y
      }
    };
    if (
      node.data &&
      typeof node.data.labelHeight === 'number' &&
      Number.isFinite(node.data.labelHeight)
    ) {
      viewItem.labelHeight = node.data.labelHeight;
    }
    return viewItem;
  });

  const connectors: Connector[] = graph.edges.map((edge) => {
    const connector: Connector = {
      id: edge.id,
      anchors: [
        { id: `${edge.id}-source`, ref: { item: edge.source } },
        { id: `${edge.id}-target`, ref: { item: edge.target } }
      ]
    };
    if (edge.label !== undefined) {
      connector.description = edge.label.slice(0, 1000);
    }
    if (edge.style !== undefined) {
      connector.style = edge.style as ConnectorStyle;
    }
    if (edge.showArrow !== undefined) {
      connector.showArrow = edge.showArrow;
    }
    if (edge.data) {
      if (typeof edge.data.color === 'string') {
        connector.color = edge.data.color;
      }
      if (typeof edge.data.customColor === 'string') {
        connector.customColor = edge.data.customColor;
      }
      if (
        typeof edge.data.width === 'number' &&
        Number.isFinite(edge.data.width)
      ) {
        connector.width = edge.data.width;
      }
    }
    return connector;
  });

  const title = (graph.title ?? graph.id).slice(0, 100);
  const view: View = {
    id: graph.id,
    lastUpdated: graph.metadata.updatedAt ?? graph.metadata.createdAt,
    name: title,
    items: viewItems,
    connectors
  };

  if (graph.description !== undefined) {
    view.description = graph.description.slice(0, 1000);
  }

  const model: Model = {
    version: graph.schemaVersion,
    title,
    items,
    views: [view],
    icons: [],
    colors: []
  };

  if (graph.description !== undefined) {
    model.description = graph.description.slice(0, 1000);
  }

  return model;
}
