"use strict";
var __webpack_module_cache__ = {};
function __webpack_require__(moduleId) {
    var cachedModule = __webpack_module_cache__[moduleId];
    if (void 0 !== cachedModule) return cachedModule.exports;
    var module = __webpack_module_cache__[moduleId] = {
        exports: {}
    };
    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
    return module.exports;
}
(()=>{
    __webpack_require__.n = (module)=>{
        var getter = module && module.__esModule ? ()=>module['default'] : ()=>module;
        __webpack_require__.d(getter, {
            a: getter
        });
        return getter;
    };
})();
(()=>{
    __webpack_require__.d = (exports1, definition)=>{
        for(var key in definition)if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports1, key)) Object.defineProperty(exports1, key, {
            enumerable: true,
            get: definition[key]
        });
    };
})();
(()=>{
    __webpack_require__.o = (obj, prop)=>Object.prototype.hasOwnProperty.call(obj, prop);
})();
(()=>{
    __webpack_require__.r = (exports1)=>{
        if ("u" > typeof Symbol && Symbol.toStringTag) Object.defineProperty(exports1, Symbol.toStringTag, {
            value: 'Module'
        });
        Object.defineProperty(exports1, '__esModule', {
            value: true
        });
    };
})();
var __webpack_exports__ = {};
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
    colorSchema: ()=>colorSchema,
    connectorLabelSchema: ()=>connectorLabelSchema,
    useIsoflow: ()=>useIsoflow,
    version: ()=>version,
    viewItemSchema: ()=>viewItemSchema,
    viewsSchema: ()=>viewsSchema,
    INITIAL_DATA: ()=>INITIAL_DATA,
    colorsSchema: ()=>colorsSchema,
    rectangleSchema: ()=>rectangleSchema,
    reducers: ()=>reducers_namespaceObject,
    allLocales: ()=>i18n,
    viewSchema: ()=>viewSchema,
    zhCN: ()=>zh_CN,
    connectorSchema: ()=>connectorSchema,
    default: ()=>src_Isoflow,
    iconsSchema: ()=>iconsSchema,
    enUS: ()=>en_US,
    anchorSchema: ()=>anchorSchema,
    modelItemsSchema: ()=>modelItemsSchema,
    modelItemSchema: ()=>modelItemSchema,
    connectorStyleOptions: ()=>connectorStyleOptions,
    INITIAL_SCENE_STATE: ()=>INITIAL_SCENE_STATE,
    textBoxSchema: ()=>textBoxSchema,
    Isoflow: ()=>Isoflow,
    connectorLineTypeOptions: ()=>connectorLineTypeOptions,
    iconSchema: ()=>iconSchema,
    modelSchema: ()=>modelSchema
});
var reducers_namespaceObject = {};
__webpack_require__.r(reducers_namespaceObject);
__webpack_require__.d(reducers_namespaceObject, {
    createModelItem: ()=>modelItem_createModelItem,
    deleteModelItem: ()=>modelItem_deleteModelItem,
    syncConnector: ()=>syncConnector,
    updateModelItem: ()=>modelItem_updateModelItem,
    view: ()=>view_view
});
const jsx_runtime_namespaceObject = require("react/jsx-runtime");
const external_react_namespaceObject = require("react");
var external_react_default = /*#__PURE__*/ __webpack_require__.n(external_react_namespaceObject);
const styles_namespaceObject = require("@mui/material/styles");
const material_namespaceObject = require("@mui/material");
const customVars = {
    appPadding: {
        x: 40,
        y: 40
    },
    toolMenu: {
        height: 40
    },
    customPalette: {
        diagramBg: '#f6faff',
        defaultColor: '#a5b8f3'
    }
};
const createShadows = ()=>{
    const shadows = Array(25).fill('none').map((shadow, i)=>{
        if (0 === i) return 'none';
        return `0px 10px 20px ${i - 10}px rgba(0,0,0,0.25)`;
    });
    return shadows;
};
const themeConfig = {
    customVars,
    shadows: createShadows(),
    transitions: {
        duration: {
            shortest: 50,
            shorter: 100,
            short: 150,
            standard: 200,
            complex: 250,
            enteringScreen: 150,
            leavingScreen: 100
        }
    },
    typography: {
        h2: {
            fontSize: '4em',
            fontStyle: 'bold',
            lineHeight: 1.2
        },
        h5: {
            fontSize: '1.3em',
            lineHeight: 1.2
        },
        body1: {
            fontSize: '0.85em',
            lineHeight: 1.2
        },
        body2: {
            fontSize: '0.75em',
            lineHeight: 1.2
        }
    },
    palette: {
        secondary: {
            main: '#df004c'
        }
    },
    components: {
        MuiCard: {
            defaultProps: {
                elevation: 0,
                variant: 'outlined'
            }
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    backgroundColor: 'white'
                }
            }
        },
        MuiButtonBase: {
            defaultProps: {
                disableRipple: true,
                disableTouchRipple: true
            }
        },
        MuiButton: {
            defaultProps: {
                disableElevation: true,
                variant: 'contained',
                disableRipple: true,
                disableTouchRipple: true
            },
            styleOverrides: {
                root: {
                    textTransform: 'none'
                }
            }
        },
        MuiSvgIcon: {
            defaultProps: {
                color: 'action'
            },
            styleOverrides: {
                root: {
                    width: 17,
                    height: 17
                }
            }
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined'
            },
            styleOverrides: {
                root: {
                    '.MuiInputBase-input': {}
                }
            }
        }
    }
};
const theme_theme = (0, material_namespaceObject.createTheme)(themeConfig);
const external_immer_namespaceObject = require("immer");
const modelFromModelStore = (modelStore)=>({
        version: modelStore.version,
        title: modelStore.title,
        description: modelStore.description,
        colors: modelStore.colors,
        icons: modelStore.icons,
        items: modelStore.items,
        views: modelStore.views
    });
const external_chroma_js_namespaceObject = require("chroma-js");
var external_chroma_js_default = /*#__PURE__*/ __webpack_require__.n(external_chroma_js_namespaceObject);
const external_uuid_namespaceObject = require("uuid");
const generateId = ()=>(0, external_uuid_namespaceObject.v4)();
const clamp = (num, min, max)=>Math.max(Math.min(num, max), min);
const roundToTwoDecimalPlaces = (num)=>Math.round(100 * num) / 100;
const getColorVariant = (color, variant, { alpha = 1, grade = 1 })=>{
    switch(variant){
        case 'light':
            return external_chroma_js_default()(color).brighten(grade).alpha(alpha).css();
        case 'dark':
            return external_chroma_js_default()(color).darken(grade).saturate(grade).alpha(alpha).css();
        default:
            return external_chroma_js_default()(color).alpha(alpha).css();
    }
};
const setWindowCursor = (cursor)=>{
    window.document.body.style.cursor = cursor;
};
const toPx = (value)=>`${value}px`;
const categoriseIcons = (icons)=>{
    const categories = [];
    icons.forEach((icon)=>{
        const collection = categories.find((cat)=>cat.name === icon.collection);
        if (collection) collection.icons.push(icon);
        else categories.push({
            name: icon.collection,
            icons: [
                icon
            ]
        });
    });
    return categories;
};
const getStartingMode = (editorMode)=>{
    switch(editorMode){
        case 'EDITABLE':
            return {
                type: 'CURSOR',
                showCursor: true,
                mousedownItem: null
            };
        case 'EXPLORABLE_READONLY':
            return {
                type: 'PAN',
                showCursor: false
            };
        case 'NON_INTERACTIVE':
            return {
                type: 'INTERACTIONS_DISABLED',
                showCursor: false
            };
        default:
            throw new Error('Invalid editor mode.');
    }
};
function common_getItemByIdOrThrow(values, id) {
    const index = values.findIndex((val)=>val.id === id);
    if (-1 === index) throw new Error(`Item with id "${id}" not found.`);
    return {
        value: values[index],
        index
    };
}
function getItemById(values, id) {
    const index = values.findIndex((val)=>val.id === id);
    if (-1 === index) return null;
    return {
        value: values[index],
        index
    };
}
const external_zustand_namespaceObject = require("zustand");
class CoordsUtils {
    static isEqual(base, operand) {
        return base.x === operand.x && base.y === operand.y;
    }
    static subtract(base, operand) {
        return {
            x: base.x - operand.x,
            y: base.y - operand.y
        };
    }
    static add(base, operand) {
        return {
            x: base.x + operand.x,
            y: base.y + operand.y
        };
    }
    static multiply(base, operand) {
        return {
            x: base.x * operand,
            y: base.y * operand
        };
    }
    static toString(coords) {
        return `x: ${coords.x}, y: ${coords.y}`;
    }
    static sum(coords) {
        return coords.x + coords.y;
    }
    static zero() {
        return {
            x: 0,
            y: 0
        };
    }
}
const UNPROJECTED_TILE_SIZE = 100;
const TILE_PROJECTION_MULTIPLIERS = {
    width: 1.415,
    height: 0.819
};
const PROJECTED_TILE_SIZE = {
    width: UNPROJECTED_TILE_SIZE * TILE_PROJECTION_MULTIPLIERS.width,
    height: UNPROJECTED_TILE_SIZE * TILE_PROJECTION_MULTIPLIERS.height
};
const DEFAULT_COLOR = {
    id: '__DEFAULT__',
    value: customVars.customPalette.defaultColor
};
const DEFAULT_FONT_FAMILY = 'Roboto, Arial, sans-serif';
const VIEW_DEFAULTS = {
    name: 'Untitled view',
    items: [],
    connectors: [],
    rectangles: [],
    textBoxes: []
};
const VIEW_ITEM_DEFAULTS = {
    labelHeight: 80
};
const CONNECTOR_DEFAULTS = {
    width: 10,
    description: '',
    startLabel: '',
    endLabel: '',
    startLabelHeight: 0,
    centerLabelHeight: 0,
    endLabelHeight: 0,
    labels: [],
    customColor: '',
    anchors: [],
    style: 'SOLID',
    lineType: 'SINGLE',
    showArrow: true
};
const CONNECTOR_SEARCH_OFFSET = {
    x: 1,
    y: 1
};
const TEXTBOX_DEFAULTS = {
    orientation: 'X',
    fontSize: 0.6,
    content: 'Text'
};
const TEXTBOX_PADDING = 0.2;
const TEXTBOX_FONT_WEIGHT = 'bold';
const RECTANGLE_DEFAULTS = {
    customColor: ''
};
const ZOOM_INCREMENT = 0.05;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 1;
const TRANSFORM_ANCHOR_SIZE = 30;
const TRANSFORM_CONTROLS_COLOR = '#0392ff';
const INITIAL_DATA = {
    title: 'Untitled',
    version: '',
    icons: [],
    colors: [
        DEFAULT_COLOR
    ],
    items: [],
    views: [],
    fitToView: false
};
const INITIAL_UI_STATE = {
    zoom: 1,
    scroll: {
        position: CoordsUtils.zero(),
        offset: CoordsUtils.zero()
    }
};
const INITIAL_SCENE_STATE = {
    connectors: {},
    textBoxes: {}
};
const MAIN_MENU_OPTIONS = [
    'ACTION.OPEN',
    'EXPORT.JSON',
    'EXPORT.PNG',
    'ACTION.CLEAR_CANVAS',
    'LINK.DISCORD',
    'LINK.GITHUB',
    'VERSION'
];
const DEFAULT_ICON = {
    id: 'default',
    name: 'block',
    isIsometric: true,
    url: ''
};
const DEFAULT_LABEL_HEIGHT = 20;
const PROJECT_BOUNDING_BOX_PADDING = 3;
const MARKDOWN_EMPTY_VALUE = '<p><br></p>';
const MAX_HISTORY_SIZE = 50;
const createHistoryState = (initialModel)=>({
        past: [],
        present: initialModel,
        future: [],
        maxHistorySize: MAX_HISTORY_SIZE
    });
const extractModelData = (state)=>({
        version: state.version,
        title: state.title,
        description: state.description,
        colors: state.colors,
        icons: state.icons,
        items: state.items,
        views: state.views
    });
const initialState = ()=>(0, external_zustand_namespaceObject.createStore)((set, get)=>{
        const initialModel = {
            ...INITIAL_DATA
        };
        const saveToHistory = ()=>{
            set((state)=>{
                const currentModel = extractModelData(state);
                const newPast = [
                    ...state.history.past,
                    state.history.present
                ];
                if (newPast.length > state.history.maxHistorySize) newPast.shift();
                return {
                    ...state,
                    history: {
                        ...state.history,
                        past: newPast,
                        present: currentModel,
                        future: []
                    }
                };
            });
        };
        const undo = ()=>{
            const { history } = get();
            if (0 === history.past.length) return false;
            const previous = history.past[history.past.length - 1];
            const newPast = history.past.slice(0, history.past.length - 1);
            set((state)=>({
                    ...previous,
                    history: {
                        ...state.history,
                        past: newPast,
                        present: previous,
                        future: [
                            state.history.present,
                            ...state.history.future
                        ]
                    }
                }));
            return true;
        };
        const redo = ()=>{
            const { history } = get();
            if (0 === history.future.length) return false;
            const next = history.future[0];
            const newFuture = history.future.slice(1);
            set((state)=>({
                    ...next,
                    history: {
                        ...state.history,
                        past: [
                            ...state.history.past,
                            state.history.present
                        ],
                        present: next,
                        future: newFuture
                    }
                }));
            return true;
        };
        const canUndo = ()=>get().history.past.length > 0;
        const canRedo = ()=>get().history.future.length > 0;
        const clearHistory = ()=>{
            const currentState = get();
            const currentModel = extractModelData(currentState);
            set((state)=>({
                    ...state,
                    history: createHistoryState(currentModel)
                }));
        };
        return {
            ...initialModel,
            history: createHistoryState(initialModel),
            actions: {
                get,
                set: (updates, skipHistory = false)=>{
                    if (!skipHistory) saveToHistory();
                    set((state)=>({
                            ...state,
                            ...updates
                        }));
                },
                undo,
                redo,
                canUndo,
                canRedo,
                saveToHistory,
                clearHistory
            }
        };
    });
const ModelContext = /*#__PURE__*/ (0, external_react_namespaceObject.createContext)(null);
const ModelProvider = ({ children })=>{
    const storeRef = (0, external_react_namespaceObject.useRef)(void 0);
    if (!storeRef.current) storeRef.current = initialState();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ModelContext.Provider, {
        value: storeRef.current,
        children: children
    });
};
function useModelStore(selector, equalityFn) {
    const store = (0, external_react_namespaceObject.useContext)(ModelContext);
    if (null === store) throw new Error('Missing provider in the tree');
    const value = (0, external_zustand_namespaceObject.useStore)(store, selector, equalityFn);
    return value;
}
const sceneStore_MAX_HISTORY_SIZE = 50;
const createSceneHistoryState = (initialScene)=>({
        past: [],
        present: initialScene,
        future: [],
        maxHistorySize: sceneStore_MAX_HISTORY_SIZE
    });
const extractSceneData = (state)=>({
        connectors: state.connectors,
        textBoxes: state.textBoxes
    });
const sceneStore_initialState = ()=>(0, external_zustand_namespaceObject.createStore)((set, get)=>{
        const initialScene = {
            connectors: {},
            textBoxes: {}
        };
        const saveToHistory = ()=>{
            set((state)=>{
                const currentScene = extractSceneData(state);
                const newPast = [
                    ...state.history.past,
                    state.history.present
                ];
                if (newPast.length > state.history.maxHistorySize) newPast.shift();
                return {
                    ...state,
                    history: {
                        ...state.history,
                        past: newPast,
                        present: currentScene,
                        future: []
                    }
                };
            });
        };
        const undo = ()=>{
            const { history } = get();
            if (0 === history.past.length) return false;
            const previous = history.past[history.past.length - 1];
            const newPast = history.past.slice(0, history.past.length - 1);
            set((state)=>({
                    ...previous,
                    history: {
                        ...state.history,
                        past: newPast,
                        present: previous,
                        future: [
                            state.history.present,
                            ...state.history.future
                        ]
                    }
                }));
            return true;
        };
        const redo = ()=>{
            const { history } = get();
            if (0 === history.future.length) return false;
            const next = history.future[0];
            const newFuture = history.future.slice(1);
            set((state)=>({
                    ...next,
                    history: {
                        ...state.history,
                        past: [
                            ...state.history.past,
                            state.history.present
                        ],
                        present: next,
                        future: newFuture
                    }
                }));
            return true;
        };
        const canUndo = ()=>get().history.past.length > 0;
        const canRedo = ()=>get().history.future.length > 0;
        const clearHistory = ()=>{
            const currentState = get();
            const currentScene = extractSceneData(currentState);
            set((state)=>({
                    ...state,
                    history: createSceneHistoryState(currentScene)
                }));
        };
        return {
            ...initialScene,
            history: createSceneHistoryState(initialScene),
            actions: {
                get,
                set: (updates, skipHistory = false)=>{
                    if (!skipHistory) saveToHistory();
                    set((state)=>({
                            ...state,
                            ...updates
                        }));
                },
                undo,
                redo,
                canUndo,
                canRedo,
                saveToHistory,
                clearHistory
            }
        };
    });
const SceneContext = /*#__PURE__*/ (0, external_react_namespaceObject.createContext)(null);
const SceneProvider = ({ children })=>{
    const storeRef = (0, external_react_namespaceObject.useRef)(void 0);
    if (!storeRef.current) storeRef.current = sceneStore_initialState();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneContext.Provider, {
        value: storeRef.current,
        children: children
    });
};
function useSceneStore(selector, equalityFn) {
    const store = (0, external_react_namespaceObject.useContext)(SceneContext);
    if (null === store) throw new Error('Missing provider in the tree');
    const value = (0, external_zustand_namespaceObject.useStore)(store, selector, equalityFn);
    return value;
}
const en_US_locale = {
    common: {
        exampleText: "This is an example text"
    },
    mainMenu: {
        undo: "Undo",
        redo: "Redo",
        open: "Open",
        exportJson: "Export as JSON",
        exportCompactJson: "Export as Compact JSON",
        exportImage: "Export as image",
        clearCanvas: "Clear the canvas",
        settings: "Settings",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Keyboard Shortcuts & Help",
        close: "Close",
        keyboardShortcuts: "Keyboard Shortcuts",
        mouseInteractions: "Mouse Interactions",
        action: "Action",
        shortcut: "Shortcut",
        method: "Method",
        description: "Description",
        note: "Note:",
        noteContent: "Keyboard shortcuts are disabled when typing in input fields, text areas, or content-editable elements to prevent conflicts.",
        undoAction: "Undo",
        undoDescription: "Undo the last action",
        redoAction: "Redo",
        redoDescription: "Redo the last undone action",
        redoAltAction: "Redo (Alternative)",
        redoAltDescription: "Alternative redo shortcut",
        helpAction: "Help",
        helpDescription: "Open help dialog with keyboard shortcuts",
        zoomInAction: "Zoom In",
        zoomInShortcut: "Mouse Wheel Up",
        zoomInDescription: "Zoom in on the canvas",
        zoomOutAction: "Zoom Out",
        zoomOutShortcut: "Mouse Wheel Down",
        zoomOutDescription: "Zoom out from the canvas",
        panCanvasAction: "Pan Canvas",
        panCanvasShortcut: "Left-click + Drag",
        panCanvasDescription: "Pan the canvas when in Pan mode",
        contextMenuAction: "Context Menu",
        contextMenuShortcut: "Right-click",
        contextMenuDescription: "Open context menu for items or empty space",
        selectToolAction: "Select Tool",
        selectToolShortcut: "Click Select button",
        selectToolDescription: "Switch to selection mode",
        panToolAction: "Pan Tool",
        panToolShortcut: "Click Pan button",
        panToolDescription: "Switch to pan mode for moving canvas",
        addItemAction: "Add Item",
        addItemShortcut: "Click Add item button",
        addItemDescription: "Open icon picker to add new items",
        drawRectangleAction: "Draw Rectangle",
        drawRectangleShortcut: "Click Rectangle button",
        drawRectangleDescription: "Switch to rectangle drawing mode",
        createConnectorAction: "Create Connector",
        createConnectorShortcut: "Click Connector button",
        createConnectorDescription: "Switch to connector mode",
        addTextAction: "Add Text",
        addTextShortcut: "Click Text button",
        addTextDescription: "Create a new text box"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Tip: Creating Connectors",
        tipConnectorTools: "Tip: Connector Tools",
        clickInstructionStart: "Click",
        clickInstructionMiddle: "on the first node or point, then",
        clickInstructionEnd: "on the second node or point to create a connection.",
        nowClickTarget: "Now click on the target to complete the connection.",
        dragStart: "Drag",
        dragEnd: "from the first node to the second node to create a connection.",
        rerouteStart: "To reroute a connector,",
        rerouteMiddle: "left-click",
        rerouteEnd: "on any point along the connector line and drag to create or move anchor points."
    },
    lassoHintTooltip: {
        tipLasso: "Tip: Lasso Selection",
        tipFreehandLasso: "Tip: Freehand Lasso Selection",
        lassoDragStart: "Click and drag",
        lassoDragEnd: "to draw a rectangular selection box around items you want to select.",
        freehandDragStart: "Click and drag",
        freehandDragMiddle: "to draw a",
        freehandDragEnd: "freeform shape",
        freehandComplete: "around items. Release to select all items inside the shape.",
        moveStart: "Once selected,",
        moveMiddle: "click inside the selection",
        moveEnd: "and drag to move all selected items together."
    },
    importHintTooltip: {
        title: "Import Diagrams",
        instructionStart: "To import diagrams, click the",
        menuButton: "menu button",
        instructionMiddle: "(☰) in the top left corner, then select",
        openButton: "\"Open\"",
        instructionEnd: "to load your diagram files."
    },
    connectorRerouteTooltip: {
        title: "Tip: Reroute Connectors",
        instructionStart: "Once your connectors are placed you can reroute them as you please.",
        instructionSelect: "Select the connector",
        instructionMiddle: "first, then",
        instructionClick: "click on the connector path",
        instructionAnd: "and",
        instructionDrag: "drag",
        instructionEnd: "to change it!"
    },
    connectorEmptySpaceTooltip: {
        message: "To connect this connector to a node,",
        instruction: "left-click on the end of the connector and drag it to the desired node."
    },
    settings: {
        zoom: {
            description: "Configure zoom behavior when using the mouse wheel.",
            zoomToCursor: "Zoom to Cursor",
            zoomToCursorDesc: "When enabled, zoom in/out centered on the mouse cursor position. When disabled, zoom is centered on the canvas."
        },
        hotkeys: {
            title: "Hotkey Settings",
            profile: "Hotkey Profile",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "No Hotkeys",
            tool: "Tool",
            hotkey: "Hotkey",
            toolSelect: "Select",
            toolPan: "Pan",
            toolAddItem: "Add Item",
            toolRectangle: "Rectangle",
            toolConnector: "Connector",
            toolText: "Text",
            note: "Note: Hotkeys work when not typing in text fields"
        },
        pan: {
            title: "Pan Settings",
            mousePanOptions: "Mouse Pan Options",
            emptyAreaClickPan: "Click and drag on empty area",
            middleClickPan: "Middle click and drag",
            rightClickPan: "Right click and drag",
            ctrlClickPan: "Ctrl + click and drag",
            altClickPan: "Alt + click and drag",
            keyboardPanOptions: "Keyboard Pan Options",
            arrowKeys: "Arrow keys",
            wasdKeys: "WASD keys",
            ijklKeys: "IJKL keys",
            keyboardPanSpeed: "Keyboard Pan Speed",
            note: "Note: Pan options work in addition to the dedicated Pan tool"
        },
        connector: {
            title: "Connector Settings",
            connectionMode: "Connection Creation Mode",
            clickMode: "Click Mode (Recommended)",
            clickModeDesc: "Click the first node, then click the second node to create a connection",
            dragMode: "Drag Mode",
            dragModeDesc: "Click and drag from the first node to the second node",
            note: "Note: You can change this setting at any time. The selected mode will be used when the Connector tool is active."
        },
        iconPacks: {
            title: "Icon Pack Management",
            lazyLoading: "Enable Lazy Loading",
            lazyLoadingDesc: "Load icon packs on demand for faster startup",
            availablePacks: "Available Icon Packs",
            coreIsoflow: "Core Isoflow (Always Loaded)",
            alwaysEnabled: "Always enabled",
            awsPack: "AWS Icons",
            gcpPack: "Google Cloud Icons",
            azurePack: "Azure Icons",
            kubernetesPack: "Kubernetes Icons",
            loading: "Loading...",
            loaded: "Loaded",
            notLoaded: "Not loaded",
            iconCount: "{count} icons",
            lazyLoadingDisabledNote: "Lazy loading is disabled. All icon packs are loaded at startup.",
            note: "Icon packs can be enabled or disabled based on your needs. Disabled packs will reduce memory usage and improve performance."
        }
    },
    lazyLoadingWelcome: {
        title: "New Feature: Lazy Loading!",
        message: "Hey! After popular demand, we have implemented Lazy Loading of icons, so now if you want to enable non-standard icon packs you can enable them in the 'Configuration' section.",
        configPath: "Click on the Hamburger icon",
        configPath2: "in the top left to access Configuration.",
        canDisable: "You can disable this behaviour if you wish.",
        signature: "-Stan"
    }
};
const en_US = en_US_locale;
const LocaleContext = /*#__PURE__*/ (0, external_react_namespaceObject.createContext)(en_US);
const LocaleProvider = ({ locale, children })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LocaleContext.Provider, {
        value: locale,
        children: children
    });
const useLocale = ()=>{
    const context = (0, external_react_namespaceObject.useContext)(LocaleContext);
    if (!context) throw new Error('useLocale must be used within a LocaleProvider');
    return context;
};
function useTranslation(namespace) {
    const locale = useLocale();
    if (namespace) {
        const namespaceData = locale[namespace];
        const t = (key)=>{
            const value = namespaceData[key];
            return 'string' == typeof value ? value : String(key);
        };
        return {
            t
        };
    }
    {
        const t = (key)=>{
            const parts = key.split('.');
            let current = locale;
            for (const part of parts)if (!current || 'object' != typeof current || !(part in current)) return key;
            else current = current[part];
            return 'string' == typeof current ? current : key;
        };
        return {
            t
        };
    }
}
require("react-quill-new/dist/quill.snow.css");
const GlobalStyles = ()=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.GlobalStyles, {
        styles: {
            div: {
                boxSizing: 'border-box'
            }
        }
    });
const ProjectionOrientationEnum = {
    X: 'X',
    Y: 'Y'
};
const EditorModeEnum = {
    NON_INTERACTIVE: 'NON_INTERACTIVE',
    EXPLORABLE_READONLY: 'EXPLORABLE_READONLY',
    EDITABLE: 'EDITABLE'
};
class SizeUtils {
    static isEqual(base, operand) {
        return base.width === operand.width && base.height === operand.height;
    }
    static subtract(base, operand) {
        return {
            width: base.width - operand.width,
            height: base.height - operand.height
        };
    }
    static add(base, operand) {
        return {
            width: base.width + operand.width,
            height: base.height + operand.height
        };
    }
    static multiply(base, operand) {
        return {
            width: base.width * operand,
            height: base.height * operand
        };
    }
    static toString(size) {
        return `width: ${size.width}, height: ${size.height}`;
    }
    static zero() {
        return {
            width: 0,
            y: 0
        };
    }
}
const external_pathfinding_namespaceObject = require("pathfinding");
var external_pathfinding_default = /*#__PURE__*/ __webpack_require__.n(external_pathfinding_namespaceObject);
const findPath = ({ gridSize, from, to })=>{
    const grid = new (external_pathfinding_default()).Grid(gridSize.width, gridSize.height);
    const finder = new (external_pathfinding_default()).AStarFinder({
        heuristic: external_pathfinding_default().Heuristic.manhattan,
        diagonalMovement: external_pathfinding_default().DiagonalMovement.Always
    });
    const path = finder.findPath(from.x, from.y, to.x, to.y, grid);
    const pathTiles = path.map((tile)=>({
            x: tile[0],
            y: tile[1]
        }));
    return pathTiles;
};
const screenToIso = ({ mouse, zoom, scroll, rendererSize })=>{
    const projectedTileSize = SizeUtils.multiply(PROJECTED_TILE_SIZE, zoom);
    const halfW = projectedTileSize.width / 2;
    const halfH = projectedTileSize.height / 2;
    const projectPosition = {
        x: 0.5 * -rendererSize.width + mouse.x - scroll.position.x,
        y: 0.5 * -rendererSize.height + mouse.y - scroll.position.y
    };
    const tile = {
        x: Math.floor((projectPosition.x + halfW) / projectedTileSize.width - projectPosition.y / projectedTileSize.height),
        y: -Math.floor((projectPosition.y + halfH) / projectedTileSize.height + projectPosition.x / projectedTileSize.width)
    };
    return tile;
};
const getTilePosition = ({ tile, origin = 'CENTER' })=>{
    const halfW = PROJECTED_TILE_SIZE.width / 2;
    const halfH = PROJECTED_TILE_SIZE.height / 2;
    const position = {
        x: halfW * tile.x - halfW * tile.y,
        y: -(halfH * tile.x + halfH * tile.y)
    };
    switch(origin){
        case 'TOP':
            return CoordsUtils.add(position, {
                x: 0,
                y: -halfH
            });
        case 'BOTTOM':
            return CoordsUtils.add(position, {
                x: 0,
                y: halfH
            });
        case 'LEFT':
            return CoordsUtils.add(position, {
                x: -halfW,
                y: 0
            });
        case 'RIGHT':
            return CoordsUtils.add(position, {
                x: halfW,
                y: 0
            });
        case 'CENTER':
        default:
            return position;
    }
};
const sortByPosition = (tiles)=>{
    const xSorted = [
        ...tiles
    ];
    const ySorted = [
        ...tiles
    ];
    xSorted.sort((a, b)=>a.x - b.x);
    ySorted.sort((a, b)=>a.y - b.y);
    const highest = {
        byX: xSorted[xSorted.length - 1],
        byY: ySorted[ySorted.length - 1]
    };
    const lowest = {
        byX: xSorted[0],
        byY: ySorted[0]
    };
    const lowX = lowest.byX.x;
    const highX = highest.byX.x;
    const lowY = lowest.byY.y;
    const highY = highest.byY.y;
    return {
        byX: xSorted,
        byY: ySorted,
        highest,
        lowest,
        lowX,
        lowY,
        highX,
        highY
    };
};
const isWithinBounds = (tile, bounds)=>{
    const { lowX, lowY, highX, highY } = sortByPosition(bounds);
    return tile.x >= lowX && tile.x <= highX && tile.y >= lowY && tile.y <= highY;
};
const getBoundingBox = (tiles, offset = CoordsUtils.zero())=>{
    const { lowX, lowY, highX, highY } = sortByPosition(tiles);
    return [
        {
            x: lowX - offset.x,
            y: lowY - offset.y
        },
        {
            x: highX + offset.x,
            y: lowY - offset.y
        },
        {
            x: highX + offset.x,
            y: highY + offset.y
        },
        {
            x: lowX - offset.x,
            y: highY + offset.y
        }
    ];
};
const getBoundingBoxSize = (boundingBox)=>{
    const { lowX, lowY, highX, highY } = sortByPosition(boundingBox);
    return {
        width: highX - lowX + 1,
        height: highY - lowY + 1
    };
};
const isoProjectionBaseValues = [
    0.707,
    -0.409,
    0.707,
    0.409,
    0,
    -0.816
];
const getIsoMatrix = (orientation)=>{
    switch(orientation){
        case ProjectionOrientationEnum.Y:
            return (0, external_immer_namespaceObject.produce)(isoProjectionBaseValues, (draft)=>{
                draft[1] = -draft[1];
                draft[2] = -draft[2];
            });
        case ProjectionOrientationEnum.X:
        default:
            return isoProjectionBaseValues;
    }
};
const getIsoProjectionCss = (orientation)=>{
    const matrixTransformValues = getIsoMatrix(orientation);
    return `matrix(${matrixTransformValues.join(', ')})`;
};
const incrementZoom = (zoom)=>{
    const newZoom = clamp(zoom + ZOOM_INCREMENT, MIN_ZOOM, MAX_ZOOM);
    return roundToTwoDecimalPlaces(newZoom);
};
const decrementZoom = (zoom)=>{
    const newZoom = clamp(zoom - ZOOM_INCREMENT, MIN_ZOOM, MAX_ZOOM);
    return roundToTwoDecimalPlaces(newZoom);
};
const getMouse = ({ interactiveElement, zoom, scroll, lastMouse, mouseEvent, rendererSize })=>{
    const componentOffset = interactiveElement.getBoundingClientRect();
    const offset = {
        x: componentOffset?.left ?? 0,
        y: componentOffset?.top ?? 0
    };
    const { clientX, clientY } = mouseEvent;
    const mousePosition = {
        x: clientX - offset.x,
        y: clientY - offset.y
    };
    const newPosition = {
        screen: mousePosition,
        tile: screenToIso({
            mouse: mousePosition,
            zoom,
            scroll,
            rendererSize
        })
    };
    const newDelta = {
        screen: CoordsUtils.subtract(newPosition.screen, lastMouse.position.screen),
        tile: CoordsUtils.subtract(newPosition.tile, lastMouse.position.tile)
    };
    const getMousedown = ()=>{
        switch(mouseEvent.type){
            case 'mousedown':
                return newPosition;
            case 'mousemove':
                return lastMouse.mousedown;
            default:
                return null;
        }
    };
    const nextMouse = {
        position: newPosition,
        delta: newDelta,
        mousedown: getMousedown()
    };
    return nextMouse;
};
const getAllAnchors = (connectors)=>connectors.reduce((acc, connector)=>[
            ...acc,
            ...connector.anchors
        ], []);
const getAnchorTile = (anchor, view)=>{
    if (anchor.ref.item) {
        const viewItem = common_getItemByIdOrThrow(view.items, anchor.ref.item).value;
        return viewItem.tile;
    }
    if (anchor.ref.anchor) {
        const allAnchors = getAllAnchors(view.connectors ?? []);
        const nextAnchor = common_getItemByIdOrThrow(allAnchors, anchor.ref.anchor).value;
        return getAnchorTile(nextAnchor, view);
    }
    if (anchor.ref.tile) return anchor.ref.tile;
    throw new Error('Could not get anchor tile.');
};
const normalisePositionFromOrigin = ({ position, origin })=>CoordsUtils.subtract(origin, position);
const getConnectorPath = ({ anchors, view })=>{
    if (anchors.length < 2) throw new Error(`Connector needs at least two anchors (receieved: ${anchors.length})`);
    const anchorPosition = anchors.map((anchor)=>getAnchorTile(anchor, view));
    const searchArea = getBoundingBox(anchorPosition, CONNECTOR_SEARCH_OFFSET);
    const sorted = sortByPosition(searchArea);
    const searchAreaSize = getBoundingBoxSize(searchArea);
    const rectangle = {
        from: {
            x: sorted.highX,
            y: sorted.highY
        },
        to: {
            x: sorted.lowX,
            y: sorted.lowY
        }
    };
    const positionsNormalisedFromSearchArea = anchorPosition.map((position)=>normalisePositionFromOrigin({
            position,
            origin: rectangle.from
        }));
    const tiles = positionsNormalisedFromSearchArea.reduce((acc, position, i)=>{
        if (0 === i) return acc;
        const prev = positionsNormalisedFromSearchArea[i - 1];
        const path = findPath({
            from: prev,
            to: position,
            gridSize: searchAreaSize
        });
        return [
            ...acc,
            ...path
        ];
    }, []);
    return {
        tiles,
        rectangle
    };
};
const hasMovedTile = (mouse)=>{
    if (!mouse.delta) return false;
    return !CoordsUtils.isEqual(mouse.delta.tile, CoordsUtils.zero());
};
const connectorPathTileToGlobal = (tile, origin)=>CoordsUtils.subtract(CoordsUtils.subtract(origin, CONNECTOR_SEARCH_OFFSET), CoordsUtils.subtract(tile, CONNECTOR_SEARCH_OFFSET));
const getTextBoxEndTile = (textBox, size)=>{
    if (textBox.orientation === ProjectionOrientationEnum.X) return CoordsUtils.add(textBox.tile, {
        x: size.width,
        y: 0
    });
    return CoordsUtils.add(textBox.tile, {
        x: 0,
        y: -size.width
    });
};
const getItemAtTile = ({ tile, scene })=>{
    const viewItem = scene.items.find((item)=>CoordsUtils.isEqual(item.tile, tile));
    if (viewItem) return {
        type: 'ITEM',
        id: viewItem.id
    };
    const textBox = scene.textBoxes.find((tb)=>{
        const textBoxTo = getTextBoxEndTile(tb, tb.size);
        const textBoxBounds = getBoundingBox([
            tb.tile,
            {
                x: Math.ceil(textBoxTo.x),
                y: 'X' === tb.orientation ? Math.ceil(textBoxTo.y) : Math.floor(textBoxTo.y)
            }
        ]);
        return isWithinBounds(tile, textBoxBounds);
    });
    if (textBox) return {
        type: 'TEXTBOX',
        id: textBox.id
    };
    const connector = scene.connectors.find((con)=>con.path.tiles.find((pathTile)=>{
            const globalPathTile = connectorPathTileToGlobal(pathTile, con.path.rectangle.from);
            return CoordsUtils.isEqual(globalPathTile, tile);
        }));
    if (connector) return {
        type: 'CONNECTOR',
        id: connector.id
    };
    const rectangle = scene.rectangles.find(({ from, to })=>isWithinBounds(tile, [
            from,
            to
        ]));
    if (rectangle) return {
        type: 'RECTANGLE',
        id: rectangle.id
    };
    return null;
};
const getTextWidth = (text, fontProps)=>{
    if (!text) return 0;
    const paddingX = TEXTBOX_PADDING * UNPROJECTED_TILE_SIZE;
    const fontSizePx = toPx(fontProps.fontSize * UNPROJECTED_TILE_SIZE);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get canvas context');
    context.font = `${fontProps.fontWeight} ${fontSizePx} ${fontProps.fontFamily}`;
    const metrics = context.measureText(text);
    canvas.remove();
    return (metrics.width + 2 * paddingX) / UNPROJECTED_TILE_SIZE - 0.8;
};
const getTextBoxDimensions = (textBox)=>{
    const width = getTextWidth(textBox.content, {
        fontSize: textBox.fontSize ?? TEXTBOX_DEFAULTS.fontSize,
        fontFamily: DEFAULT_FONT_FAMILY,
        fontWeight: TEXTBOX_FONT_WEIGHT
    });
    const height = 1;
    return {
        width,
        height
    };
};
const outermostCornerPositions = [
    'BOTTOM',
    'RIGHT',
    'TOP',
    'LEFT'
];
const convertBoundsToNamedAnchors = (boundingBox)=>({
        BOTTOM_LEFT: boundingBox[0],
        BOTTOM_RIGHT: boundingBox[1],
        TOP_RIGHT: boundingBox[2],
        TOP_LEFT: boundingBox[3]
    });
const getAnchorAtTile = (tile, anchors)=>anchors.find((anchor)=>Boolean(anchor.ref.tile && CoordsUtils.isEqual(anchor.ref.tile, tile)));
const getAnchorParent = (anchorId, connectors)=>{
    const connector = connectors.find((con)=>con.anchors.find((anchor)=>anchor.id === anchorId));
    if (!connector) throw new Error(`Could not find connector with anchor id ${anchorId}`);
    return connector;
};
const getTileScrollPosition = (tile, origin)=>{
    const tilePosition = getTilePosition({
        tile,
        origin
    });
    return {
        x: -tilePosition.x,
        y: -tilePosition.y
    };
};
const getConnectorsByViewItem = (viewItemId, connectors)=>connectors.filter((connector)=>connector.anchors.find((anchor)=>anchor.ref.item === viewItemId));
const getConnectorDirectionIcon = (connectorTiles)=>{
    if (connectorTiles.length < 2) return null;
    const iconTile = connectorTiles[connectorTiles.length - 2];
    const lastTile = connectorTiles[connectorTiles.length - 1];
    let rotation;
    if (lastTile.x > iconTile.x) rotation = lastTile.y > iconTile.y ? 135 : lastTile.y < iconTile.y ? 45 : 90;
    if (lastTile.x < iconTile.x) rotation = lastTile.y > iconTile.y ? -135 : lastTile.y < iconTile.y ? -45 : -90;
    if (lastTile.x === iconTile.x) rotation = lastTile.y > iconTile.y ? 180 : lastTile.y < iconTile.y ? 0 : -90;
    return {
        x: iconTile.x * UNPROJECTED_TILE_SIZE + UNPROJECTED_TILE_SIZE / 2,
        y: iconTile.y * UNPROJECTED_TILE_SIZE + UNPROJECTED_TILE_SIZE / 2,
        rotation
    };
};
const getProjectBounds = (view, padding = PROJECT_BOUNDING_BOX_PADDING)=>{
    const itemTiles = view.items.map((item)=>item.tile);
    const connectors = view.connectors ?? [];
    const connectorTiles = connectors.reduce((acc, connector)=>{
        const path = getConnectorPath({
            anchors: connector.anchors,
            view
        });
        return [
            ...acc,
            path.rectangle.from,
            path.rectangle.to
        ];
    }, []);
    const rectangles = view.rectangles ?? [];
    const rectangleTiles = rectangles.reduce((acc, rectangle)=>[
            ...acc,
            rectangle.from,
            rectangle.to
        ], []);
    const textBoxes = view.textBoxes ?? [];
    const textBoxTiles = textBoxes.reduce((acc, textBox)=>{
        const size = getTextBoxDimensions(textBox);
        return [
            ...acc,
            textBox.tile,
            CoordsUtils.add(textBox.tile, {
                x: size.width,
                y: size.height
            })
        ];
    }, []);
    let allTiles = [
        ...itemTiles,
        ...connectorTiles,
        ...rectangleTiles,
        ...textBoxTiles
    ];
    if (0 === allTiles.length) {
        const centerTile = CoordsUtils.zero();
        allTiles = [
            centerTile,
            centerTile,
            centerTile,
            centerTile
        ];
    }
    const corners = getBoundingBox(allTiles, {
        x: padding,
        y: padding
    });
    return corners;
};
const renderer_getVisualBounds = (view, padding = 50)=>{
    let minX = 1 / 0, maxX = -1 / 0, minY = 1 / 0, maxY = -1 / 0;
    view.items.forEach((item)=>{
        const pos = getTilePosition({
            tile: item.tile
        });
        const itemSize = 50;
        minX = Math.min(minX, pos.x - itemSize / 2);
        maxX = Math.max(maxX, pos.x + itemSize / 2);
        minY = Math.min(minY, pos.y - itemSize / 2);
        maxY = Math.max(maxY, pos.y + itemSize / 2);
    });
    const connectors = view.connectors ?? [];
    connectors.forEach((connector)=>{
        const path = getConnectorPath({
            anchors: connector.anchors,
            view
        });
        path.tiles.forEach((tile)=>{
            const globalTile = connectorPathTileToGlobal(tile, path.rectangle.from);
            const pos = getTilePosition({
                tile: globalTile
            });
            minX = Math.min(minX, pos.x);
            maxX = Math.max(maxX, pos.x);
            minY = Math.min(minY, pos.y);
            maxY = Math.max(maxY, pos.y);
        });
    });
    const textBoxes = view.textBoxes ?? [];
    textBoxes.forEach((textBox)=>{
        const pos = getTilePosition({
            tile: textBox.tile
        });
        const size = getTextBoxDimensions(textBox);
        const endPos = getTilePosition({
            tile: getTextBoxEndTile(textBox, size)
        });
        minX = Math.min(minX, pos.x, endPos.x);
        maxX = Math.max(maxX, pos.x, endPos.x);
        minY = Math.min(minY, pos.y, endPos.y);
        maxY = Math.max(maxY, pos.y, endPos.y);
    });
    const rectangles = view.rectangles ?? [];
    rectangles.forEach((rectangle)=>{
        const fromPos = getTilePosition({
            tile: rectangle.from
        });
        const toPos = getTilePosition({
            tile: rectangle.to
        });
        minX = Math.min(minX, fromPos.x, toPos.x);
        maxX = Math.max(maxX, fromPos.x, toPos.x);
        minY = Math.min(minY, fromPos.y, toPos.y);
        maxY = Math.max(maxY, fromPos.y, toPos.y);
    });
    if (minX === 1 / 0) return {
        x: 0,
        y: 0,
        width: 200,
        height: 200
    };
    return {
        x: minX - padding,
        y: minY - padding,
        width: maxX - minX + 2 * padding,
        height: maxY - minY + 2 * padding
    };
};
const renderer_getUnprojectedBounds = (view)=>{
    const projectBounds = getProjectBounds(view);
    const cornerPositions = projectBounds.map((corner)=>getTilePosition({
            tile: corner
        }));
    const sortedCorners = sortByPosition(cornerPositions);
    const topLeft = {
        x: sortedCorners.lowX,
        y: sortedCorners.lowY
    };
    const size = getBoundingBoxSize(cornerPositions);
    return {
        width: size.width,
        height: size.height,
        x: topLeft.x,
        y: topLeft.y
    };
};
const renderer_getFitToViewParams = (view, viewportSize)=>{
    const projectBounds = getProjectBounds(view);
    const sortedCornerPositions = sortByPosition(projectBounds);
    const boundingBoxSize = getBoundingBoxSize(projectBounds);
    const unprojectedBounds = renderer_getUnprojectedBounds(view);
    const zoom = clamp(Math.min(viewportSize.width / unprojectedBounds.width, viewportSize.height / unprojectedBounds.height), 0, MAX_ZOOM);
    const scrollTarget = {
        x: (sortedCornerPositions.lowX + boundingBoxSize.width / 2) * zoom,
        y: (sortedCornerPositions.lowY + boundingBoxSize.height / 2) * zoom
    };
    const scroll = getTileScrollPosition(scrollTarget);
    return {
        zoom,
        scroll
    };
};
const DEFAULT_PAN_SETTINGS = {
    middleClickPan: true,
    rightClickPan: false,
    ctrlClickPan: false,
    altClickPan: false,
    emptyAreaClickPan: true,
    arrowKeysPan: true,
    wasdPan: false,
    ijklPan: false,
    keyboardPanSpeed: 20
};
const DEFAULT_ZOOM_SETTINGS = {
    zoomToCursor: true
};
const DEFAULT_LABEL_SETTINGS = {
    expandButtonPadding: 0
};
const uiStateStore_initialState = ()=>(0, external_zustand_namespaceObject.createStore)((set, get)=>({
            zoom: INITIAL_UI_STATE.zoom,
            scroll: INITIAL_UI_STATE.scroll,
            view: '',
            mainMenuOptions: [],
            editorMode: 'EXPLORABLE_READONLY',
            mode: getStartingMode('EXPLORABLE_READONLY'),
            iconCategoriesState: [],
            isMainMenuOpen: false,
            dialog: null,
            rendererEl: null,
            contextMenu: null,
            mouse: {
                position: {
                    screen: CoordsUtils.zero(),
                    tile: CoordsUtils.zero()
                },
                mousedown: null,
                delta: null
            },
            itemControls: null,
            enableDebugTools: false,
            hotkeyProfile: "smnrct",
            panSettings: DEFAULT_PAN_SETTINGS,
            zoomSettings: DEFAULT_ZOOM_SETTINGS,
            labelSettings: DEFAULT_LABEL_SETTINGS,
            connectorInteractionMode: 'click',
            expandLabels: false,
            iconPackManager: null,
            actions: {
                setView: (view)=>{
                    set({
                        view
                    });
                },
                setMainMenuOptions: (mainMenuOptions)=>{
                    set({
                        mainMenuOptions
                    });
                },
                setEditorMode: (mode)=>{
                    set({
                        editorMode: mode,
                        mode: getStartingMode(mode)
                    });
                },
                setIconCategoriesState: (iconCategoriesState)=>{
                    set({
                        iconCategoriesState
                    });
                },
                resetUiState: ()=>{
                    set({
                        mode: getStartingMode(get().editorMode),
                        scroll: {
                            position: CoordsUtils.zero(),
                            offset: CoordsUtils.zero()
                        },
                        itemControls: null,
                        zoom: 1
                    });
                },
                setMode: (mode)=>{
                    set({
                        mode
                    });
                },
                setDialog: (dialog)=>{
                    set({
                        dialog
                    });
                },
                setIsMainMenuOpen: (isMainMenuOpen)=>{
                    set({
                        isMainMenuOpen,
                        itemControls: null
                    });
                },
                incrementZoom: ()=>{
                    const { zoom } = get();
                    set({
                        zoom: incrementZoom(zoom)
                    });
                },
                decrementZoom: ()=>{
                    const { zoom } = get();
                    set({
                        zoom: decrementZoom(zoom)
                    });
                },
                setZoom: (zoom)=>{
                    set({
                        zoom
                    });
                },
                setScroll: ({ position, offset })=>{
                    set({
                        scroll: {
                            position,
                            offset: offset ?? get().scroll.offset
                        }
                    });
                },
                setItemControls: (itemControls)=>{
                    set({
                        itemControls
                    });
                },
                setContextMenu: (contextMenu)=>{
                    set({
                        contextMenu
                    });
                },
                setMouse: (mouse)=>{
                    set({
                        mouse
                    });
                },
                setEnableDebugTools: (enableDebugTools)=>{
                    set({
                        enableDebugTools
                    });
                },
                setRendererEl: (el)=>{
                    set({
                        rendererEl: el
                    });
                },
                setHotkeyProfile: (hotkeyProfile)=>{
                    set({
                        hotkeyProfile
                    });
                },
                setPanSettings: (panSettings)=>{
                    set({
                        panSettings
                    });
                },
                setZoomSettings: (zoomSettings)=>{
                    set({
                        zoomSettings
                    });
                },
                setLabelSettings: (labelSettings)=>{
                    set({
                        labelSettings
                    });
                },
                setConnectorInteractionMode: (connectorInteractionMode)=>{
                    set({
                        connectorInteractionMode
                    });
                },
                setExpandLabels: (expandLabels)=>{
                    set({
                        expandLabels
                    });
                },
                setIconPackManager: (iconPackManager)=>{
                    set({
                        iconPackManager
                    });
                }
            }
        }));
const UiStateContext = /*#__PURE__*/ (0, external_react_namespaceObject.createContext)(null);
const UiStateProvider = ({ children })=>{
    const storeRef = (0, external_react_namespaceObject.useRef)(void 0);
    if (!storeRef.current) storeRef.current = uiStateStore_initialState();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiStateContext.Provider, {
        value: storeRef.current,
        children: children
    });
};
function useUiStateStore(selector) {
    const store = (0, external_react_namespaceObject.useContext)(UiStateContext);
    if (null === store) throw new Error('Missing provider in the tree');
    const value = (0, external_zustand_namespaceObject.useStore)(store, selector);
    return value;
}
const DialogTypeEnum = {
    EXPORT_IMAGE: 'EXPORT_IMAGE',
    HELP: 'HELP',
    SETTINGS: 'SETTINGS'
};
const useResizeObserver = (el)=>{
    const resizeObserverRef = (0, external_react_namespaceObject.useRef)(void 0);
    const [size, setSize] = (0, external_react_namespaceObject.useState)({
        width: 0,
        height: 0
    });
    const disconnect = (0, external_react_namespaceObject.useCallback)(()=>{
        resizeObserverRef.current?.disconnect();
    }, []);
    const observe = (0, external_react_namespaceObject.useCallback)((element)=>{
        disconnect();
        resizeObserverRef.current = new ResizeObserver(()=>{
            setSize({
                width: element.clientWidth,
                height: element.clientHeight
            });
        });
        resizeObserverRef.current.observe(element);
    }, [
        disconnect
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>()=>{
            disconnect();
        }, [
        disconnect
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (el) observe(el);
    }, [
        observe,
        el
    ]);
    return {
        size,
        disconnect,
        observe
    };
};
const modelItem_updateModelItem = (id, updates, state)=>{
    const modelItem = common_getItemByIdOrThrow(state.model.items, id);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        draft.model.items[modelItem.index] = {
            ...modelItem.value,
            ...updates
        };
    });
    return newState;
};
const modelItem_createModelItem = (newModelItem, state)=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        draft.model.items.push(newModelItem);
    });
    return modelItem_updateModelItem(newModelItem.id, newModelItem, newState);
};
const modelItem_deleteModelItem = (id, state)=>{
    const modelItem = common_getItemByIdOrThrow(state.model.items, id);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        delete draft.model.items[modelItem.index];
    });
    return newState;
};
const connector_deleteConnector = (id, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const connector = common_getItemByIdOrThrow(view.value.connectors ?? [], id);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        draft.model.views[view.index].connectors?.splice(connector.index, 1);
        delete draft.scene.connectors[id];
    });
    return newState;
};
const syncConnector = (id, { viewId, state })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const connector = common_getItemByIdOrThrow(view.value.connectors ?? [], id);
        try {
            const path = getConnectorPath({
                anchors: connector.value.anchors,
                view: view.value
            });
            draft.scene.connectors[connector.value.id] = {
                path
            };
        } catch (error) {
            draft.scene.connectors[connector.value.id] = {
                path: {
                    tiles: [],
                    rectangle: {
                        from: {
                            x: 0,
                            y: 0
                        },
                        to: {
                            x: 0,
                            y: 0
                        }
                    }
                }
            };
        }
    });
    return newState;
};
const connector_updateConnector = ({ id, ...updates }, { state, viewId })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const { connectors } = draft.model.views[view.index];
        if (!connectors) return;
        const connector = common_getItemByIdOrThrow(connectors, id);
        const newConnector = {
            ...connector.value,
            ...updates
        };
        connectors[connector.index] = newConnector;
        if (updates.anchors) {
            const stateAfterSync = syncConnector(newConnector.id, {
                viewId,
                state: draft
            });
            draft.model = stateAfterSync.model;
            draft.scene = stateAfterSync.scene;
        }
    });
    return newState;
};
const connector_createConnector = (newConnector, { state, viewId })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const { connectors } = draft.model.views[view.index];
        if (connectors) draft.model.views[view.index].connectors?.unshift(newConnector);
        else draft.model.views[view.index].connectors = [
            newConnector
        ];
        const stateAfterSync = syncConnector(newConnector.id, {
            viewId,
            state: draft
        });
        draft.model = stateAfterSync.model;
        draft.scene = stateAfterSync.scene;
    });
    return newState;
};
const syncTextBox = (id, { viewId, state })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const textBox = common_getItemByIdOrThrow(view.value.textBoxes ?? [], id);
        const textBoxSize = getTextBoxDimensions(textBox.value);
        draft.scene.textBoxes[textBox.value.id] = {
            size: textBoxSize
        };
    });
    return newState;
};
const textBox_updateTextBox = ({ id, ...updates }, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const { textBoxes } = draft.model.views[view.index];
        if (!textBoxes) return;
        const textBox = common_getItemByIdOrThrow(textBoxes, id);
        const newTextBox = {
            ...textBox.value,
            ...updates
        };
        textBoxes[textBox.index] = newTextBox;
        if (void 0 !== updates.content || void 0 !== updates.fontSize) {
            const stateAfterSync = syncTextBox(newTextBox.id, {
                viewId,
                state: draft
            });
            draft.model = stateAfterSync.model;
            draft.scene = stateAfterSync.scene;
        }
    });
    return newState;
};
const textBox_createTextBox = (newTextBox, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const { textBoxes } = draft.model.views[view.index];
        if (textBoxes) draft.model.views[view.index].textBoxes?.unshift(newTextBox);
        else draft.model.views[view.index].textBoxes = [
            newTextBox
        ];
    });
    return textBox_updateTextBox(newTextBox, {
        viewId,
        state: newState
    });
};
const textBox_deleteTextBox = (id, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const textBox = common_getItemByIdOrThrow(view.value.textBoxes ?? [], id);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        draft.model.views[view.index].textBoxes?.splice(textBox.index, 1);
        delete draft.scene.textBoxes[id];
    });
    return newState;
};
const validateConnectorAnchor = (anchor, ctx)=>{
    const issues = [];
    if (1 !== Object.keys(anchor.ref).length) issues.push({
        type: 'INVALID_ANCHOR_REF',
        params: {
            anchor: anchor.id,
            view: ctx.view.id,
            connector: ctx.connector.id
        },
        message: 'Connector includes an anchor that references more than one item.  An anchor can only reference one item.'
    });
    if (anchor.ref.item) try {
        common_getItemByIdOrThrow(ctx.view.items, anchor.ref.item);
    } catch (e) {
        issues.push({
            type: 'INVALID_ANCHOR_TO_VIEW_ITEM_REF',
            params: {
                anchor: anchor.id,
                viewItem: anchor.ref.item,
                view: ctx.view.id,
                connector: ctx.connector.id
            },
            message: 'Connector includes an anchor that references an item that does not exist in this view.'
        });
    }
    if (anchor.ref.anchor) {
        const targetAnchorId = ctx.allAnchors.map(({ id })=>id).includes(anchor.ref.anchor);
        if (!targetAnchorId) issues.push({
            type: 'INVALID_ANCHOR_TO_ANCHOR_REF',
            params: {
                destAnchor: anchor.id,
                srcAnchor: anchor.ref.anchor,
                view: ctx.view.id,
                connector: ctx.connector.id
            },
            message: 'Connector includes an anchor that references another connector anchor that does not exist in this view.'
        });
    }
    return issues;
};
const validateConnector = (connector, ctx)=>{
    const issues = [];
    if (connector.color) try {
        common_getItemByIdOrThrow(ctx.model.colors, connector.color);
    } catch (e) {
        issues.push({
            type: 'INVALID_CONNECTOR_COLOR_REF',
            params: {
                connector: connector.id,
                view: ctx.view.id,
                color: connector.color
            },
            message: 'Connector references a color that does not exist in the model.'
        });
    }
    if (connector.anchors.length < 2) issues.push({
        type: 'CONNECTOR_TOO_FEW_ANCHORS',
        params: {
            connector: connector.id,
            view: ctx.view.id
        },
        message: 'Connector must have at least two anchors.  One for the source and one for the target.'
    });
    const { anchors } = connector;
    anchors.forEach((anchor)=>{
        const anchorIssues = validateConnectorAnchor(anchor, {
            view: ctx.view,
            connector,
            allAnchors: ctx.allAnchors
        });
        issues.push(...anchorIssues);
    });
    return issues;
};
const validateRectangle = (rectangle, ctx)=>{
    const issues = [];
    if (rectangle.color) try {
        common_getItemByIdOrThrow(ctx.model.colors, rectangle.color);
    } catch (e) {
        issues.push({
            type: 'INVALID_RECTANGLE_COLOR_REF',
            params: {
                rectangle: rectangle.id,
                view: ctx.view.id,
                color: rectangle.color
            },
            message: 'Rectangle references a color that does not exist in the model.'
        });
    }
    return issues;
};
const validateView = (view, ctx)=>{
    const issues = [];
    if (view.connectors) {
        const allAnchors = getAllAnchors(view.connectors);
        view.connectors.forEach((connector)=>{
            issues.push(...validateConnector(connector, {
                view,
                model: ctx.model,
                allAnchors
            }));
        });
    }
    if (view.rectangles) view.rectangles.forEach((rectangle)=>{
        issues.push(...validateRectangle(rectangle, {
            view,
            model: ctx.model
        }));
    });
    view.items.forEach((viewItem)=>{
        try {
            common_getItemByIdOrThrow(ctx.model.items, viewItem.id);
        } catch (e) {
            issues.push({
                type: 'INVALID_VIEW_ITEM_TO_MODEL_ITEM_REF',
                params: {
                    modelItem: viewItem.id,
                    view: view.id
                },
                message: 'Invalid item in view.  The item references a non-existant item in the model.'
            });
        }
    });
    return issues;
};
const validateModelItem = (modelItem, ctx)=>{
    const issues = [];
    if (!modelItem.icon) return issues;
    try {
        common_getItemByIdOrThrow(ctx.model.icons, modelItem.icon);
    } catch (e) {
        issues.push({
            type: 'INVALID_MODEL_TO_ICON_REF',
            params: {
                modelItem: modelItem.id,
                icon: modelItem.icon
            },
            message: 'Invalid item found in the model.  The item references an icon that does not exist.'
        });
    }
    return issues;
};
const validation_validateModel = (model)=>{
    const issues = [];
    model.items.forEach((modelItem)=>{
        issues.push(...validateModelItem(modelItem, {
            model
        }));
    });
    model.views.forEach((view)=>{
        issues.push(...validateView(view, {
            model
        }));
    });
    return issues;
};
const viewItem_updateViewItem = ({ id, ...updates }, { viewId, state })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const { items } = view.value;
        if (!items) return;
        const viewItem = common_getItemByIdOrThrow(items, id);
        const newItem = {
            ...viewItem.value,
            ...updates
        };
        items[viewItem.index] = newItem;
        if (updates.tile) {
            const connectorsToUpdate = getConnectorsByViewItem(viewItem.value.id, view.value.connectors ?? []);
            const updatedConnectors = connectorsToUpdate.reduce((acc, connector)=>view_view({
                    action: 'UPDATE_CONNECTOR',
                    payload: connector,
                    ctx: {
                        viewId,
                        state: acc
                    }
                }), draft);
            draft.model.views[view.index].connectors = updatedConnectors.model.views[view.index].connectors;
            draft.scene.connectors = updatedConnectors.scene.connectors;
        }
    });
    const newView = common_getItemByIdOrThrow(newState.model.views, viewId);
    const issues = validateView(newView.value, {
        model: newState.model
    });
    if (issues.length > 0) throw new Error(issues[0].message);
    return newState;
};
const viewItem_createViewItem = (newViewItem, ctx)=>{
    const { state, viewId } = ctx;
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const { items } = draft.model.views[view.index];
        items.unshift(newViewItem);
    });
    return viewItem_updateViewItem(newViewItem, {
        viewId,
        state: newState
    });
};
const viewItem_deleteViewItem = (id, { state, viewId })=>{
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, viewId);
        const viewItem = common_getItemByIdOrThrow(view.value.items, id);
        draft.model.views[view.index].items.splice(viewItem.index, 1);
        const connectorsToDelete = getConnectorsByViewItem(viewItem.value.id, view.value.connectors ?? []);
        if (connectorsToDelete.length > 0 && draft.model.views[view.index].connectors) {
            draft.model.views[view.index].connectors = draft.model.views[view.index].connectors?.filter((connector)=>!connectorsToDelete.some((c)=>c.id === connector.id));
            connectorsToDelete.forEach((connector)=>{
                delete draft.scene.connectors[connector.id];
            });
        }
    });
    return newState;
};
const rectangle_updateRectangle = ({ id, ...updates }, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const { rectangles } = draft.model.views[view.index];
        if (!rectangles) return;
        const rectangle = common_getItemByIdOrThrow(rectangles, id);
        const newRectangle = {
            ...rectangle.value,
            ...updates
        };
        rectangles[rectangle.index] = newRectangle;
    });
    return newState;
};
const rectangle_createRectangle = (newRectangle, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        const { rectangles } = draft.model.views[view.index];
        if (rectangles) draft.model.views[view.index].rectangles?.unshift(newRectangle);
        else draft.model.views[view.index].rectangles = [
            newRectangle
        ];
    });
    return rectangle_updateRectangle(newRectangle, {
        viewId,
        state: newState
    });
};
const rectangle_deleteRectangle = (id, { viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const rectangle = common_getItemByIdOrThrow(view.value.rectangles ?? [], id);
    const newState = (0, external_immer_namespaceObject.produce)(state, (draft)=>{
        draft.model.views[view.index].rectangles?.splice(rectangle.index, 1);
    });
    return newState;
};
const updateViewTimestamp = (ctx)=>{
    const now = new Date().toISOString();
    const newState = (0, external_immer_namespaceObject.produce)(ctx.state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, ctx.viewId);
        view.value.lastUpdated = now;
    });
    return newState;
};
const syncScene = ({ viewId, state })=>{
    const view = common_getItemByIdOrThrow(state.model.views, viewId);
    const startingState = {
        model: state.model,
        scene: INITIAL_SCENE_STATE
    };
    const stateAfterConnectorsSynced = [
        ...view.value.connectors ?? []
    ].reduce((acc, connector)=>syncConnector(connector.id, {
            viewId,
            state: acc
        }), startingState);
    const stateAfterTextBoxesSynced = [
        ...view.value.textBoxes ?? []
    ].reduce((acc, textBox)=>syncTextBox(textBox.id, {
            viewId,
            state: acc
        }), stateAfterConnectorsSynced);
    return stateAfterTextBoxesSynced;
};
const deleteView = (ctx)=>{
    const newState = (0, external_immer_namespaceObject.produce)(ctx.state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, ctx.viewId);
        draft.model.views.splice(view.index, 1);
    });
    return newState;
};
const updateView = (updates, ctx)=>{
    const newState = (0, external_immer_namespaceObject.produce)(ctx.state, (draft)=>{
        const view = common_getItemByIdOrThrow(draft.model.views, ctx.viewId);
        view.value = {
            ...view.value,
            ...updates
        };
    });
    return newState;
};
const createView = (newView, ctx)=>{
    const newState = (0, external_immer_namespaceObject.produce)(ctx.state, (draft)=>{
        draft.model.views.push({
            ...VIEW_DEFAULTS,
            id: ctx.viewId,
            ...newView
        });
    });
    return newState;
};
const view_view = ({ action, payload, ctx })=>{
    let newState;
    switch(action){
        case 'SYNC_SCENE':
            newState = syncScene(ctx);
            break;
        case 'CREATE_VIEW':
            newState = createView(payload, ctx);
            break;
        case 'UPDATE_VIEW':
            newState = updateView(payload, ctx);
            break;
        case 'DELETE_VIEW':
            newState = deleteView(ctx);
            break;
        case 'CREATE_VIEWITEM':
            newState = viewItem_createViewItem(payload, ctx);
            break;
        case 'UPDATE_VIEWITEM':
            newState = viewItem_updateViewItem(payload, ctx);
            break;
        case 'DELETE_VIEWITEM':
            newState = viewItem_deleteViewItem(payload, ctx);
            break;
        case 'CREATE_CONNECTOR':
            newState = connector_createConnector(payload, ctx);
            break;
        case 'UPDATE_CONNECTOR':
            newState = connector_updateConnector(payload, ctx);
            break;
        case 'SYNC_CONNECTOR':
            newState = syncConnector(payload, ctx);
            break;
        case 'DELETE_CONNECTOR':
            newState = connector_deleteConnector(payload, ctx);
            break;
        case 'CREATE_TEXTBOX':
            newState = textBox_createTextBox(payload, ctx);
            break;
        case 'UPDATE_TEXTBOX':
            newState = textBox_updateTextBox(payload, ctx);
            break;
        case 'DELETE_TEXTBOX':
            newState = textBox_deleteTextBox(payload, ctx);
            break;
        case 'CREATE_RECTANGLE':
            newState = rectangle_createRectangle(payload, ctx);
            break;
        case 'UPDATE_RECTANGLE':
            newState = rectangle_updateRectangle(payload, ctx);
            break;
        case 'DELETE_RECTANGLE':
            newState = rectangle_deleteRectangle(payload, ctx);
            break;
        default:
            throw new Error('Invalid action.');
    }
    switch(action){
        case 'SYNC_SCENE':
        case 'DELETE_VIEW':
            return newState;
        default:
            return updateViewTimestamp({
                state: newState,
                viewId: ctx.viewId
            });
    }
};
const useScene = ()=>{
    const model = useModelStore((state)=>state);
    const scene = useSceneStore((state)=>state);
    const currentViewId = useUiStateStore((state)=>state.view);
    const transactionInProgress = (0, external_react_namespaceObject.useRef)(false);
    const currentView = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!model?.views || !currentViewId) return {
            id: '',
            name: 'Default View',
            items: [],
            connectors: [],
            rectangles: [],
            textBoxes: []
        };
        try {
            return common_getItemByIdOrThrow(model.views, currentViewId).value;
        } catch (error) {
            return model.views[0] || {
                id: currentViewId,
                name: 'Default View',
                items: [],
                connectors: [],
                rectangles: [],
                textBoxes: []
            };
        }
    }, [
        currentViewId,
        model?.views
    ]);
    const items = (0, external_react_namespaceObject.useMemo)(()=>currentView.items ?? [], [
        currentView.items
    ]);
    const colors = (0, external_react_namespaceObject.useMemo)(()=>model?.colors ?? [], [
        model?.colors
    ]);
    const connectors = (0, external_react_namespaceObject.useMemo)(()=>(currentView.connectors ?? []).map((connector)=>{
            const sceneConnector = scene?.connectors?.[connector.id];
            return {
                ...CONNECTOR_DEFAULTS,
                ...connector,
                ...sceneConnector
            };
        }), [
        currentView.connectors,
        scene?.connectors
    ]);
    const rectangles = (0, external_react_namespaceObject.useMemo)(()=>(currentView.rectangles ?? []).map((rectangle)=>({
                ...RECTANGLE_DEFAULTS,
                ...rectangle
            })), [
        currentView.rectangles
    ]);
    const textBoxes = (0, external_react_namespaceObject.useMemo)(()=>(currentView.textBoxes ?? []).map((textBox)=>{
            const sceneTextBox = scene?.textBoxes?.[textBox.id];
            return {
                ...TEXTBOX_DEFAULTS,
                ...textBox,
                ...sceneTextBox
            };
        }), [
        currentView.textBoxes,
        scene?.textBoxes
    ]);
    const getState = (0, external_react_namespaceObject.useCallback)(()=>({
            model: {
                version: model?.version ?? '',
                title: model?.title ?? '',
                description: model?.description,
                colors: model?.colors ?? [],
                icons: model?.icons ?? [],
                items: model?.items ?? [],
                views: model?.views ?? []
            },
            scene: {
                connectors: scene?.connectors ?? {},
                textBoxes: scene?.textBoxes ?? {}
            }
        }), [
        model,
        scene
    ]);
    const setState = (0, external_react_namespaceObject.useCallback)((newState)=>{
        if (model?.actions?.set && scene?.actions?.set) {
            model.actions.set(newState.model, true);
            scene.actions.set(newState.scene, true);
        }
    }, [
        model?.actions,
        scene?.actions
    ]);
    const saveToHistoryBeforeChange = (0, external_react_namespaceObject.useCallback)(()=>{
        if (transactionInProgress.current) return;
        model?.actions?.saveToHistory?.();
        scene?.actions?.saveToHistory?.();
    }, [
        model?.actions,
        scene?.actions
    ]);
    const createModelItem = (0, external_react_namespaceObject.useCallback)((newModelItem)=>{
        if (!model?.actions || !scene?.actions) return getState();
        if (!transactionInProgress.current) saveToHistoryBeforeChange();
        const newState = modelItem_createModelItem(newModelItem, getState());
        setState(newState);
        return newState;
    }, [
        getState,
        setState,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const updateModelItem = (0, external_react_namespaceObject.useCallback)((id, updates)=>{
        if (!model?.actions || !scene?.actions) return;
        saveToHistoryBeforeChange();
        const newState = modelItem_updateModelItem(id, updates, getState());
        setState(newState);
    }, [
        getState,
        setState,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const deleteModelItem = (0, external_react_namespaceObject.useCallback)((id)=>{
        if (!model?.actions || !scene?.actions) return;
        saveToHistoryBeforeChange();
        const newState = modelItem_deleteModelItem(id, getState());
        setState(newState);
    }, [
        getState,
        setState,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const createViewItem = (0, external_react_namespaceObject.useCallback)((newViewItem, currentState)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        if (!transactionInProgress.current) saveToHistoryBeforeChange();
        const stateToUse = currentState || getState();
        const newState = view_view({
            action: 'CREATE_VIEWITEM',
            payload: newViewItem,
            ctx: {
                viewId: currentViewId,
                state: stateToUse
            }
        });
        setState(newState);
        return newState;
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const updateViewItem = (0, external_react_namespaceObject.useCallback)((id, updates, currentState)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return getState();
        if (!transactionInProgress.current) saveToHistoryBeforeChange();
        const stateToUse = currentState || getState();
        const newState = view_view({
            action: 'UPDATE_VIEWITEM',
            payload: {
                id,
                ...updates
            },
            ctx: {
                viewId: currentViewId,
                state: stateToUse
            }
        });
        setState(newState);
        return newState;
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const deleteViewItem = (0, external_react_namespaceObject.useCallback)((id)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'DELETE_VIEWITEM',
            payload: id,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const createConnector = (0, external_react_namespaceObject.useCallback)((newConnector)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'CREATE_CONNECTOR',
            payload: newConnector,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const updateConnector = (0, external_react_namespaceObject.useCallback)((id, updates)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'UPDATE_CONNECTOR',
            payload: {
                id,
                ...updates
            },
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const deleteConnector = (0, external_react_namespaceObject.useCallback)((id)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'DELETE_CONNECTOR',
            payload: id,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const createTextBox = (0, external_react_namespaceObject.useCallback)((newTextBox)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'CREATE_TEXTBOX',
            payload: newTextBox,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const updateTextBox = (0, external_react_namespaceObject.useCallback)((id, updates)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'UPDATE_TEXTBOX',
            payload: {
                id,
                ...updates
            },
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const deleteTextBox = (0, external_react_namespaceObject.useCallback)((id)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'DELETE_TEXTBOX',
            payload: id,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const createRectangle = (0, external_react_namespaceObject.useCallback)((newRectangle)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'CREATE_RECTANGLE',
            payload: newRectangle,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const updateRectangle = (0, external_react_namespaceObject.useCallback)((id, updates)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'UPDATE_RECTANGLE',
            payload: {
                id,
                ...updates
            },
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const deleteRectangle = (0, external_react_namespaceObject.useCallback)((id)=>{
        if (!model?.actions || !scene?.actions || !currentViewId) return;
        saveToHistoryBeforeChange();
        const newState = view_view({
            action: 'DELETE_RECTANGLE',
            payload: id,
            ctx: {
                viewId: currentViewId,
                state: getState()
            }
        });
        setState(newState);
    }, [
        getState,
        setState,
        currentViewId,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const transaction = (0, external_react_namespaceObject.useCallback)((operations)=>{
        if (!model?.actions || !scene?.actions) return;
        if (transactionInProgress.current) return void operations();
        saveToHistoryBeforeChange();
        transactionInProgress.current = true;
        try {
            operations();
        } finally{
            transactionInProgress.current = false;
        }
    }, [
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    const placeIcon = (0, external_react_namespaceObject.useCallback)((params)=>{
        if (!model?.actions || !scene?.actions) return;
        saveToHistoryBeforeChange();
        transactionInProgress.current = true;
        try {
            const stateAfterModelItem = createModelItem(params.modelItem);
            if (stateAfterModelItem) createViewItem(params.viewItem, stateAfterModelItem);
        } finally{
            transactionInProgress.current = false;
        }
    }, [
        createModelItem,
        createViewItem,
        saveToHistoryBeforeChange,
        model?.actions,
        scene?.actions
    ]);
    return {
        items,
        connectors,
        colors,
        rectangles,
        textBoxes,
        currentView,
        createModelItem,
        updateModelItem,
        deleteModelItem,
        createViewItem,
        updateViewItem,
        deleteViewItem,
        createConnector,
        updateConnector,
        deleteConnector,
        createTextBox,
        updateTextBox,
        deleteTextBox,
        createRectangle,
        updateRectangle,
        deleteRectangle,
        transaction,
        placeIcon
    };
};
const useHistory = ()=>{
    const transactionInProgress = (0, external_react_namespaceObject.useRef)(false);
    const modelActions = useModelStore((state)=>state?.actions);
    const sceneActions = useSceneStore((state)=>state?.actions);
    const modelCanUndo = useModelStore((state)=>state?.actions?.canUndo?.() ?? false);
    const sceneCanUndo = useSceneStore((state)=>state?.actions?.canUndo?.() ?? false);
    const modelCanRedo = useModelStore((state)=>state?.actions?.canRedo?.() ?? false);
    const sceneCanRedo = useSceneStore((state)=>state?.actions?.canRedo?.() ?? false);
    const canUndo = modelCanUndo || sceneCanUndo;
    const canRedo = modelCanRedo || sceneCanRedo;
    const transaction = (0, external_react_namespaceObject.useCallback)((operations)=>{
        if (!modelActions || !sceneActions) return;
        if (transactionInProgress.current) return void operations();
        modelActions.saveToHistory();
        sceneActions.saveToHistory();
        transactionInProgress.current = true;
        try {
            operations();
        } finally{
            transactionInProgress.current = false;
        }
    }, [
        modelActions,
        sceneActions
    ]);
    const undo = (0, external_react_namespaceObject.useCallback)(()=>{
        if (!modelActions || !sceneActions) return false;
        let undoPerformed = false;
        if (modelActions.canUndo()) undoPerformed = modelActions.undo() || undoPerformed;
        if (sceneActions.canUndo()) undoPerformed = sceneActions.undo() || undoPerformed;
        return undoPerformed;
    }, [
        modelActions,
        sceneActions
    ]);
    const redo = (0, external_react_namespaceObject.useCallback)(()=>{
        if (!modelActions || !sceneActions) return false;
        let redoPerformed = false;
        if (modelActions.canRedo()) redoPerformed = modelActions.redo() || redoPerformed;
        if (sceneActions.canRedo()) redoPerformed = sceneActions.redo() || redoPerformed;
        return redoPerformed;
    }, [
        modelActions,
        sceneActions
    ]);
    const saveToHistory = (0, external_react_namespaceObject.useCallback)(()=>{
        if (transactionInProgress.current) return;
        if (!modelActions || !sceneActions) return;
        modelActions.saveToHistory();
        sceneActions.saveToHistory();
    }, [
        modelActions,
        sceneActions
    ]);
    const clearHistory = (0, external_react_namespaceObject.useCallback)(()=>{
        if (!modelActions || !sceneActions) return;
        modelActions.clearHistory();
        sceneActions.clearHistory();
    }, [
        modelActions,
        sceneActions
    ]);
    return {
        undo,
        redo,
        canUndo,
        canRedo,
        saveToHistory,
        clearHistory,
        transaction,
        isInTransaction: ()=>transactionInProgress.current
    };
};
const HOTKEY_PROFILES = {
    qwerty: {
        select: 'q',
        pan: 'w',
        addItem: 'e',
        rectangle: 'r',
        connector: 't',
        text: 'y',
        lasso: 'l',
        freehandLasso: 'f'
    },
    smnrct: {
        select: 's',
        pan: 'm',
        addItem: 'n',
        rectangle: 'r',
        connector: 'c',
        text: 't',
        lasso: 'l',
        freehandLasso: 'f'
    },
    none: {
        select: null,
        pan: null,
        addItem: null,
        rectangle: null,
        connector: null,
        text: null,
        lasso: null,
        freehandLasso: null
    }
};
const getAnchorOrdering = (anchor, connector, view)=>{
    const anchorTile = getAnchorTile(anchor, view);
    const index = connector.path.tiles.findIndex((pathTile)=>{
        const globalTile = connectorPathTileToGlobal(pathTile, connector.path.rectangle.from);
        return CoordsUtils.isEqual(globalTile, anchorTile);
    });
    if (-1 === index) throw new Error(`Could not calculate ordering index of anchor [anchorId: ${anchor.id}]`);
    return index;
};
const getAnchor = (connectorId, tile, scene)=>{
    const connector = common_getItemByIdOrThrow(scene.connectors, connectorId).value;
    const anchor = getAnchorAtTile(tile, connector.anchors);
    if (!anchor) {
        const newAnchor = {
            id: generateId(),
            ref: {
                tile
            }
        };
        const orderedAnchors = [
            ...connector.anchors,
            newAnchor
        ].map((anch)=>({
                ...anch,
                ordering: getAnchorOrdering(anch, connector, scene.currentView)
            })).sort((a, b)=>a.ordering - b.ordering);
        scene.updateConnector(connector.id, {
            anchors: orderedAnchors
        });
        return newAnchor;
    }
    return anchor;
};
const mousedown = ({ uiState, scene, isRendererInteraction })=>{
    if ('CURSOR' !== uiState.mode.type || !isRendererInteraction) return;
    const itemAtTile = getItemAtTile({
        tile: uiState.mouse.position.tile,
        scene
    });
    if (itemAtTile) uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
        draft.mousedownItem = itemAtTile;
    }));
    else {
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            draft.mousedownItem = null;
        }));
        uiState.actions.setItemControls(null);
        uiState.actions.setContextMenu({
            type: 'EMPTY',
            tile: uiState.mouse.position.tile
        });
    }
};
const Cursor = {
    entry: (state)=>{
        const { uiState } = state;
        if ('CURSOR' !== uiState.mode.type) return;
        if (uiState.mode.mousedownItem) mousedown(state);
    },
    mousemove: ({ scene, uiState })=>{
        if ('CURSOR' !== uiState.mode.type || !hasMovedTile(uiState.mouse)) return;
        let item = uiState.mode.mousedownItem;
        if (item?.type === 'CONNECTOR' && uiState.mouse.mousedown) {
            const anchor = getAnchor(item.id, uiState.mouse.mousedown.tile, scene);
            item = {
                type: 'CONNECTOR_ANCHOR',
                id: anchor.id
            };
        }
        if (item) uiState.actions.setMode({
            type: 'DRAG_ITEMS',
            showCursor: true,
            items: [
                item
            ],
            isInitialMovement: true
        });
        else if (uiState.mouse.mousedown) uiState.actions.setMode({
            type: 'PAN',
            showCursor: false
        });
    },
    mousedown,
    mouseup: ({ uiState, isRendererInteraction })=>{
        if ('CURSOR' !== uiState.mode.type || !isRendererInteraction) return;
        const hasMoved = uiState.mouse.mousedown && hasMovedTile(uiState.mouse);
        if (uiState.mode.mousedownItem && !hasMoved) {
            if ('ITEM' === uiState.mode.mousedownItem.type) uiState.actions.setItemControls({
                type: 'ITEM',
                id: uiState.mode.mousedownItem.id
            });
            else if ('RECTANGLE' === uiState.mode.mousedownItem.type) uiState.actions.setItemControls({
                type: 'RECTANGLE',
                id: uiState.mode.mousedownItem.id
            });
            else if ('CONNECTOR' === uiState.mode.mousedownItem.type) uiState.actions.setItemControls({
                type: 'CONNECTOR',
                id: uiState.mode.mousedownItem.id
            });
            else if ('TEXTBOX' === uiState.mode.mousedownItem.type) uiState.actions.setItemControls({
                type: 'TEXTBOX',
                id: uiState.mode.mousedownItem.id
            });
        } else uiState.actions.setItemControls(null);
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            draft.mousedownItem = null;
        }));
    }
};
const findNearestUnoccupiedTile = (targetTile, scene, maxDistance = 10)=>{
    const itemAtTarget = getItemAtTile({
        tile: targetTile,
        scene
    });
    if (!itemAtTarget || 'ITEM' !== itemAtTarget.type) return targetTile;
    const directions = [
        {
            x: 1,
            y: 0
        },
        {
            x: 0,
            y: 1
        },
        {
            x: -1,
            y: 0
        },
        {
            x: 0,
            y: -1
        }
    ];
    for(let distance = 1; distance <= maxDistance; distance++){
        let currentTile = {
            x: targetTile.x - distance,
            y: targetTile.y - distance
        };
        for(let side = 0; side < 4; side++){
            const direction = directions[side];
            const sideLength = 2 * distance;
            for(let step = 0; step < sideLength; step++){
                currentTile = {
                    x: currentTile.x + direction.x,
                    y: currentTile.y + direction.y
                };
                const itemAtTile = getItemAtTile({
                    tile: currentTile,
                    scene
                });
                if (!itemAtTile || 'ITEM' !== itemAtTile.type) return currentTile;
            }
        }
    }
    return null;
};
const findNearestUnoccupiedTilesForGroup = (items, scene, excludeIds = [])=>{
    const result = [];
    const occupiedTiles = new Set();
    scene.items.forEach((item)=>{
        if (!excludeIds.includes(item.id)) occupiedTiles.add(`${item.tile.x},${item.tile.y}`);
    });
    for (const item of items){
        let foundTile = null;
        const targetKey = `${item.targetTile.x},${item.targetTile.y}`;
        if (occupiedTiles.has(targetKey)) for(let distance = 1; distance <= 10; distance++){
            for(let dx = -distance; dx <= distance; dx++){
                for(let dy = -distance; dy <= distance; dy++)if (Math.abs(dx) === distance || Math.abs(dy) === distance) {
                    const checkTile = {
                        x: item.targetTile.x + dx,
                        y: item.targetTile.y + dy
                    };
                    const checkKey = `${checkTile.x},${checkTile.y}`;
                    if (!occupiedTiles.has(checkKey)) {
                        const itemAtTile = getItemAtTile({
                            tile: checkTile,
                            scene
                        });
                        if (!itemAtTile || 'ITEM' !== itemAtTile.type || excludeIds.includes(itemAtTile.id)) {
                            foundTile = checkTile;
                            break;
                        }
                    }
                }
                if (foundTile) break;
            }
            if (foundTile) break;
        }
        else foundTile = item.targetTile;
        if (!foundTile) return null;
        result.push(foundTile);
        occupiedTiles.add(`${foundTile.x},${foundTile.y}`);
    }
    return result;
};
const dragItems = (items, tile, delta, scene)=>{
    const itemRefs = items.filter((item)=>'ITEM' === item.type);
    const otherRefs = items.filter((item)=>'ITEM' !== item.type);
    if (itemRefs.length > 0) {
        const itemsWithTargets = itemRefs.map((item)=>{
            const node = common_getItemByIdOrThrow(scene.items, item.id).value;
            return {
                id: item.id,
                targetTile: CoordsUtils.add(node.tile, delta)
            };
        });
        const newTiles = findNearestUnoccupiedTilesForGroup(itemsWithTargets, scene, itemRefs.map((item)=>item.id));
        if (newTiles) scene.transaction(()=>{
            let currentState;
            itemRefs.forEach((item, index)=>{
                currentState = scene.updateViewItem(item.id, {
                    tile: newTiles[index]
                }, currentState);
            });
        });
    }
    otherRefs.forEach((item)=>{
        if ('RECTANGLE' === item.type) {
            if (itemRefs.length > 0) return;
            const rectangle = common_getItemByIdOrThrow(scene.rectangles, item.id).value;
            const newFrom = CoordsUtils.add(rectangle.from, delta);
            const newTo = CoordsUtils.add(rectangle.to, delta);
            scene.updateRectangle(item.id, {
                from: newFrom,
                to: newTo
            });
        } else if ('TEXTBOX' === item.type) {
            const textBox = common_getItemByIdOrThrow(scene.textBoxes, item.id).value;
            scene.updateTextBox(item.id, {
                tile: CoordsUtils.add(textBox.tile, delta)
            });
        } else if ('CONNECTOR_ANCHOR' === item.type) {
            const connector = getAnchorParent(item.id, scene.connectors);
            const newConnector = (0, external_immer_namespaceObject.produce)(connector, (draft)=>{
                const anchor = common_getItemByIdOrThrow(connector.anchors, item.id);
                const itemAtTile = getItemAtTile({
                    tile,
                    scene
                });
                switch(itemAtTile?.type){
                    case 'ITEM':
                        draft.anchors[anchor.index] = {
                            ...anchor.value,
                            ref: {
                                item: itemAtTile.id
                            }
                        };
                        break;
                    case 'CONNECTOR_ANCHOR':
                        draft.anchors[anchor.index] = {
                            ...anchor.value,
                            ref: {
                                anchor: itemAtTile.id
                            }
                        };
                        break;
                    default:
                        draft.anchors[anchor.index] = {
                            ...anchor.value,
                            ref: {
                                tile
                            }
                        };
                        break;
                }
            });
            scene.updateConnector(connector.id, newConnector);
        }
    });
};
const DragItems = {
    entry: ({ uiState, rendererRef })=>{
        if ('DRAG_ITEMS' !== uiState.mode.type || !uiState.mouse.mousedown) return;
        const renderer = rendererRef;
        renderer.style.userSelect = 'none';
    },
    exit: ({ rendererRef })=>{
        const renderer = rendererRef;
        renderer.style.userSelect = 'auto';
    },
    mousemove: ({ uiState, scene })=>{
        if ('DRAG_ITEMS' !== uiState.mode.type || !uiState.mouse.mousedown) return;
        if (uiState.mode.isInitialMovement) {
            const delta = CoordsUtils.subtract(uiState.mouse.position.tile, uiState.mouse.mousedown.tile);
            dragItems(uiState.mode.items, uiState.mouse.position.tile, delta, scene);
            uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                draft.isInitialMovement = false;
            }));
            return;
        }
        if (!hasMovedTile(uiState.mouse) || !uiState.mouse.delta?.tile) return;
        const delta = uiState.mouse.delta.tile;
        dragItems(uiState.mode.items, uiState.mouse.position.tile, delta, scene);
    },
    mouseup: ({ uiState })=>{
        uiState.actions.setItemControls(null);
        uiState.actions.setMode({
            type: 'CURSOR',
            showCursor: true,
            mousedownItem: null
        });
    }
};
const DrawRectangle = {
    entry: ()=>{
        setWindowCursor('crosshair');
    },
    exit: ()=>{
        setWindowCursor('default');
    },
    mousemove: ({ uiState, scene })=>{
        if ('RECTANGLE.DRAW' !== uiState.mode.type || !hasMovedTile(uiState.mouse) || !uiState.mode.id || !uiState.mouse.mousedown) return;
        scene.updateRectangle(uiState.mode.id, {
            to: uiState.mouse.position.tile
        });
    },
    mousedown: ({ uiState, scene, isRendererInteraction })=>{
        if ('RECTANGLE.DRAW' !== uiState.mode.type || !isRendererInteraction) return;
        const newRectangleId = generateId();
        scene.createRectangle({
            id: newRectangleId,
            color: scene.colors[0].id,
            from: uiState.mouse.position.tile,
            to: uiState.mouse.position.tile
        });
        const newMode = (0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            draft.id = newRectangleId;
        });
        uiState.actions.setMode(newMode);
    },
    mouseup: ({ uiState })=>{
        if ('RECTANGLE.DRAW' !== uiState.mode.type || !uiState.mode.id) return;
        uiState.actions.setMode({
            type: 'CURSOR',
            showCursor: true,
            mousedownItem: null
        });
    }
};
const TransformRectangle = {
    entry: ()=>{},
    exit: ()=>{},
    mousemove: ({ uiState, scene })=>{
        if ('RECTANGLE.TRANSFORM' !== uiState.mode.type || !hasMovedTile(uiState.mouse)) return;
        if (uiState.mode.selectedAnchor) {
            const rectangle = common_getItemByIdOrThrow(scene.rectangles, uiState.mode.id).value;
            const rectangleBounds = getBoundingBox([
                rectangle.to,
                rectangle.from
            ]);
            const namedBounds = convertBoundsToNamedAnchors(rectangleBounds);
            if ('BOTTOM_LEFT' === uiState.mode.selectedAnchor || 'TOP_RIGHT' === uiState.mode.selectedAnchor) {
                const nextBounds = getBoundingBox([
                    'BOTTOM_LEFT' === uiState.mode.selectedAnchor ? namedBounds.TOP_RIGHT : namedBounds.BOTTOM_LEFT,
                    uiState.mouse.position.tile
                ]);
                const nextNamedBounds = convertBoundsToNamedAnchors(nextBounds);
                scene.updateRectangle(uiState.mode.id, {
                    from: nextNamedBounds.TOP_RIGHT,
                    to: nextNamedBounds.BOTTOM_LEFT
                });
            } else if ('BOTTOM_RIGHT' === uiState.mode.selectedAnchor || 'TOP_LEFT' === uiState.mode.selectedAnchor) {
                const nextBounds = getBoundingBox([
                    'BOTTOM_RIGHT' === uiState.mode.selectedAnchor ? namedBounds.TOP_LEFT : namedBounds.BOTTOM_RIGHT,
                    uiState.mouse.position.tile
                ]);
                const nextNamedBounds = convertBoundsToNamedAnchors(nextBounds);
                scene.updateRectangle(uiState.mode.id, {
                    from: nextNamedBounds.TOP_LEFT,
                    to: nextNamedBounds.BOTTOM_RIGHT
                });
            }
        }
    },
    mousedown: ()=>{},
    mouseup: ({ uiState })=>{
        if ('RECTANGLE.TRANSFORM' !== uiState.mode.type) return;
        uiState.actions.setMode({
            type: 'CURSOR',
            mousedownItem: null,
            showCursor: true
        });
    }
};
const Connector = {
    entry: ()=>{
        setWindowCursor('crosshair');
    },
    exit: ()=>{
        setWindowCursor('default');
    },
    mousemove: ({ uiState, scene })=>{
        if ('CONNECTOR' !== uiState.mode.type || !uiState.mode.id || !hasMovedTile(uiState.mouse)) return;
        const connectorMode = uiState.mode;
        if ('drag' === uiState.connectorInteractionMode || connectorMode.isConnecting) {
            const connectorItem = (scene.currentView.connectors ?? []).find((c)=>c.id === connectorMode.id);
            if (!connectorItem) return;
            const itemAtTile = getItemAtTile({
                tile: uiState.mouse.position.tile,
                scene
            });
            if (itemAtTile?.type === 'ITEM') {
                const newConnector = (0, external_immer_namespaceObject.produce)(connectorItem, (draft)=>{
                    draft.anchors[1] = {
                        id: generateId(),
                        ref: {
                            item: itemAtTile.id
                        }
                    };
                });
                scene.updateConnector(connectorMode.id, newConnector);
            } else {
                const newConnector = (0, external_immer_namespaceObject.produce)(connectorItem, (draft)=>{
                    draft.anchors[1] = {
                        id: generateId(),
                        ref: {
                            tile: uiState.mouse.position.tile
                        }
                    };
                });
                scene.updateConnector(connectorMode.id, newConnector);
            }
        }
    },
    mousedown: ({ uiState, scene, isRendererInteraction })=>{
        if ('CONNECTOR' !== uiState.mode.type || !isRendererInteraction) return;
        const itemAtTile = getItemAtTile({
            tile: uiState.mouse.position.tile,
            scene
        });
        if ('click' === uiState.connectorInteractionMode) if (uiState.mode.startAnchor) {
            const currentMode = uiState.mode;
            if (currentMode.id) {
                const connector = (scene.currentView.connectors ?? []).find((c)=>c.id === currentMode.id);
                if (!connector) return void uiState.actions.setMode({
                    type: 'CONNECTOR',
                    showCursor: true,
                    id: null,
                    startAnchor: void 0,
                    isConnecting: false
                });
                const newConnector = (0, external_immer_namespaceObject.produce)(connector, (draft)=>{
                    if (itemAtTile?.type === 'ITEM') draft.anchors[1] = {
                        id: generateId(),
                        ref: {
                            item: itemAtTile.id
                        }
                    };
                    else draft.anchors[1] = {
                        id: generateId(),
                        ref: {
                            tile: uiState.mouse.position.tile
                        }
                    };
                });
                scene.updateConnector(currentMode.id, newConnector);
                uiState.actions.setMode({
                    type: 'CONNECTOR',
                    showCursor: true,
                    id: null,
                    startAnchor: void 0,
                    isConnecting: false
                });
            }
        } else {
            const startAnchor = itemAtTile?.type === 'ITEM' ? {
                itemId: itemAtTile.id
            } : {
                tile: uiState.mouse.position.tile
            };
            const newConnector = {
                id: generateId(),
                color: scene.colors[0].id,
                anchors: []
            };
            if (itemAtTile && 'ITEM' === itemAtTile.type) newConnector.anchors = [
                {
                    id: generateId(),
                    ref: {
                        item: itemAtTile.id
                    }
                },
                {
                    id: generateId(),
                    ref: {
                        item: itemAtTile.id
                    }
                }
            ];
            else newConnector.anchors = [
                {
                    id: generateId(),
                    ref: {
                        tile: uiState.mouse.position.tile
                    }
                },
                {
                    id: generateId(),
                    ref: {
                        tile: uiState.mouse.position.tile
                    }
                }
            ];
            scene.createConnector(newConnector);
            uiState.actions.setMode({
                type: 'CONNECTOR',
                showCursor: true,
                id: newConnector.id,
                startAnchor,
                isConnecting: true
            });
        }
        else {
            const newConnector = {
                id: generateId(),
                color: scene.colors[0].id,
                anchors: []
            };
            if (itemAtTile && 'ITEM' === itemAtTile.type) newConnector.anchors = [
                {
                    id: generateId(),
                    ref: {
                        item: itemAtTile.id
                    }
                },
                {
                    id: generateId(),
                    ref: {
                        item: itemAtTile.id
                    }
                }
            ];
            else newConnector.anchors = [
                {
                    id: generateId(),
                    ref: {
                        tile: uiState.mouse.position.tile
                    }
                },
                {
                    id: generateId(),
                    ref: {
                        tile: uiState.mouse.position.tile
                    }
                }
            ];
            scene.createConnector(newConnector);
            uiState.actions.setMode({
                type: 'CONNECTOR',
                showCursor: true,
                id: newConnector.id
            });
        }
    },
    mouseup: ({ uiState, scene })=>{
        if ('CONNECTOR' !== uiState.mode.type || !uiState.mode.id) return;
        if ('drag' === uiState.connectorInteractionMode) uiState.actions.setMode({
            type: 'CONNECTOR',
            showCursor: true,
            id: null
        });
    }
};
const Pan = {
    entry: ()=>{
        setWindowCursor('grab');
    },
    exit: ()=>{
        setWindowCursor('default');
    },
    mousemove: ({ uiState })=>{
        if ('PAN' !== uiState.mode.type) return;
        if (null !== uiState.mouse.mousedown) {
            const newScroll = (0, external_immer_namespaceObject.produce)(uiState.scroll, (draft)=>{
                draft.position = uiState.mouse.delta?.screen ? CoordsUtils.add(draft.position, uiState.mouse.delta.screen) : draft.position;
            });
            uiState.actions.setScroll(newScroll);
        }
    },
    mousedown: ({ uiState, isRendererInteraction })=>{
        if ('PAN' !== uiState.mode.type || !isRendererInteraction) return;
        setWindowCursor('grabbing');
    },
    mouseup: ({ uiState })=>{
        if ('PAN' !== uiState.mode.type) return;
        setWindowCursor('grab');
    }
};
const PlaceIcon = {
    mousemove: ()=>{},
    mousedown: ({ uiState, scene, isRendererInteraction })=>{
        if ('PLACE_ICON' !== uiState.mode.type || !isRendererInteraction) return;
        if (!uiState.mode.id) {
            const itemAtTile = getItemAtTile({
                tile: uiState.mouse.position.tile,
                scene
            });
            uiState.actions.setMode({
                type: 'CURSOR',
                mousedownItem: itemAtTile,
                showCursor: true
            });
            uiState.actions.setItemControls(null);
        }
    },
    mouseup: ({ uiState, scene })=>{
        if ('PLACE_ICON' !== uiState.mode.type) return;
        if (null !== uiState.mode.id) {
            const targetTile = findNearestUnoccupiedTile(uiState.mouse.position.tile, scene);
            if (targetTile) {
                const modelItemId = generateId();
                scene.placeIcon({
                    modelItem: {
                        id: modelItemId,
                        name: 'Untitled',
                        icon: uiState.mode.id
                    },
                    viewItem: {
                        ...VIEW_ITEM_DEFAULTS,
                        id: modelItemId,
                        tile: targetTile
                    }
                });
            }
        }
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            draft.id = null;
        }));
    }
};
const TextBox = {
    entry: ()=>{
        setWindowCursor('crosshair');
    },
    exit: ()=>{
        setWindowCursor('default');
    },
    mousemove: ({ uiState, scene })=>{
        if ('TEXTBOX' !== uiState.mode.type || !uiState.mode.id) return;
        scene.updateTextBox(uiState.mode.id, {
            tile: uiState.mouse.position.tile
        });
    },
    mouseup: ({ uiState, scene, isRendererInteraction })=>{
        if ('TEXTBOX' !== uiState.mode.type || !uiState.mode.id) return;
        if (isRendererInteraction) uiState.actions.setItemControls({
            type: 'TEXTBOX',
            id: uiState.mode.id
        });
        else scene.deleteTextBox(uiState.mode.id);
        uiState.actions.setMode({
            type: 'CURSOR',
            showCursor: true,
            mousedownItem: null
        });
    }
};
const getItemsInBounds = (startTile, endTile, scene)=>{
    const items = [];
    scene.items.forEach((item)=>{
        if (isWithinBounds(item.tile, [
            startTile,
            endTile
        ])) items.push({
            type: 'ITEM',
            id: item.id
        });
    });
    scene.rectangles.forEach((rectangle)=>{
        const corners = [
            rectangle.from,
            {
                x: rectangle.to.x,
                y: rectangle.from.y
            },
            rectangle.to,
            {
                x: rectangle.from.x,
                y: rectangle.to.y
            }
        ];
        const allCornersInside = corners.every((corner)=>isWithinBounds(corner, [
                startTile,
                endTile
            ]));
        if (allCornersInside) items.push({
            type: 'RECTANGLE',
            id: rectangle.id
        });
    });
    scene.textBoxes.forEach((textBox)=>{
        if (isWithinBounds(textBox.tile, [
            startTile,
            endTile
        ])) items.push({
            type: 'TEXTBOX',
            id: textBox.id
        });
    });
    return items;
};
const Lasso = {
    mousemove: ({ uiState, scene })=>{
        if ('LASSO' !== uiState.mode.type || !uiState.mouse.mousedown) return;
        if (!hasMovedTile(uiState.mouse)) return;
        if (uiState.mode.isDragging && uiState.mode.selection) return void uiState.actions.setMode({
            type: 'DRAG_ITEMS',
            showCursor: true,
            items: uiState.mode.selection.items,
            isInitialMovement: true
        });
        const startTile = uiState.mouse.mousedown.tile;
        const endTile = uiState.mouse.position.tile;
        const items = getItemsInBounds(startTile, endTile, scene);
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            if ('LASSO' === draft.type) draft.selection = {
                startTile,
                endTile,
                items
            };
        }));
    },
    mousedown: ({ uiState })=>{
        if ('LASSO' !== uiState.mode.type) return;
        if (uiState.mode.selection) {
            const isWithinSelection = isWithinBounds(uiState.mouse.position.tile, [
                uiState.mode.selection.startTile,
                uiState.mode.selection.endTile
            ]);
            if (isWithinSelection) return void uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                if ('LASSO' === draft.type) draft.isDragging = true;
            }));
            uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                if ('LASSO' === draft.type) {
                    draft.selection = null;
                    draft.isDragging = false;
                }
            }));
        }
    },
    mouseup: ({ uiState })=>{
        if ('LASSO' !== uiState.mode.type) return;
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            if ('LASSO' === draft.type) draft.isDragging = false;
        }));
    }
};
const isPointInPolygon = (point, polygon)=>{
    if (polygon.length < 3) return false;
    let inside = false;
    const x = point.x;
    const y = point.y;
    for(let i = 0, j = polygon.length - 1; i < polygon.length; j = i++){
        const xi = polygon[i].x;
        const yi = polygon[i].y;
        const xj = polygon[j].x;
        const yj = polygon[j].y;
        const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi;
        if (intersect) inside = !inside;
    }
    return inside;
};
const createSmoothPath = (points)=>{
    if (points.length < 2) return '';
    let path = `M ${points[0].x},${points[0].y}`;
    for(let i = 1; i < points.length; i++){
        const current = points[i];
        const previous = points[i - 1];
        const cpX = (previous.x + current.x) / 2;
        const cpY = (previous.y + current.y) / 2;
        if (1 === i) path += ` L ${cpX},${cpY}`;
        else path += ` Q ${previous.x},${previous.y} ${cpX},${cpY}`;
    }
    const lastPoint = points[points.length - 1];
    const secondLastPoint = points[points.length - 2];
    path += ` Q ${secondLastPoint.x},${secondLastPoint.y} ${lastPoint.x},${lastPoint.y}`;
    path += ' Z';
    return path;
};
const getItemsInFreehandBounds = (pathTiles, scene)=>{
    const items = [];
    if (pathTiles.length < 3) return items;
    scene.items.forEach((item)=>{
        if (isPointInPolygon(item.tile, pathTiles)) items.push({
            type: 'ITEM',
            id: item.id
        });
    });
    scene.rectangles.forEach((rectangle)=>{
        const corners = [
            rectangle.from,
            {
                x: rectangle.to.x,
                y: rectangle.from.y
            },
            rectangle.to,
            {
                x: rectangle.from.x,
                y: rectangle.to.y
            }
        ];
        const allCornersInside = corners.every((corner)=>isPointInPolygon(corner, pathTiles));
        if (allCornersInside) items.push({
            type: 'RECTANGLE',
            id: rectangle.id
        });
    });
    scene.textBoxes.forEach((textBox)=>{
        if (isPointInPolygon(textBox.tile, pathTiles)) items.push({
            type: 'TEXTBOX',
            id: textBox.id
        });
    });
    return items;
};
const FreehandLasso = {
    mousemove: ({ uiState, scene })=>{
        if ('FREEHAND_LASSO' !== uiState.mode.type || !uiState.mouse.mousedown) return;
        if (uiState.mode.isDragging && uiState.mode.selection) return void uiState.actions.setMode({
            type: 'DRAG_ITEMS',
            showCursor: true,
            items: uiState.mode.selection.items,
            isInitialMovement: true
        });
        const newScreenPoint = uiState.mouse.position.screen;
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            if ('FREEHAND_LASSO' === draft.type) {
                const lastPoint = draft.path[draft.path.length - 1];
                if (!lastPoint || Math.abs(newScreenPoint.x - lastPoint.x) > 5 || Math.abs(newScreenPoint.y - lastPoint.y) > 5) draft.path.push(newScreenPoint);
            }
        }));
    },
    mousedown: ({ uiState })=>{
        if ('FREEHAND_LASSO' !== uiState.mode.type) return;
        if (uiState.mode.selection) {
            const clickTile = uiState.mouse.position.tile;
            const isWithinSelection = isPointInPolygon(clickTile, uiState.mode.selection.pathTiles);
            if (isWithinSelection) return void uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                if ('FREEHAND_LASSO' === draft.type) draft.isDragging = true;
            }));
            uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                if ('FREEHAND_LASSO' === draft.type) {
                    draft.path = [
                        uiState.mouse.position.screen
                    ];
                    draft.selection = null;
                    draft.isDragging = false;
                }
            }));
            return;
        }
        uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            if ('FREEHAND_LASSO' === draft.type) {
                draft.path = [
                    uiState.mouse.position.screen
                ];
                draft.selection = null;
                draft.isDragging = false;
            }
        }));
    },
    mouseup: ({ uiState, scene })=>{
        if ('FREEHAND_LASSO' !== uiState.mode.type) return;
        if (uiState.mode.path.length >= 3 && !uiState.mode.selection) {
            const rendererSize = uiState.rendererEl?.getBoundingClientRect();
            if (!rendererSize) return;
            const pathTiles = uiState.mode.path.map((screenPoint)=>screenToIso({
                    mouse: screenPoint,
                    zoom: uiState.zoom,
                    scroll: uiState.scroll,
                    rendererSize: {
                        width: rendererSize.width,
                        height: rendererSize.height
                    }
                }));
            const items = getItemsInFreehandBounds(pathTiles, scene);
            uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
                if ('FREEHAND_LASSO' === draft.type) {
                    draft.selection = {
                        pathTiles,
                        items
                    };
                    draft.isDragging = false;
                }
            }));
        } else uiState.actions.setMode((0, external_immer_namespaceObject.produce)(uiState.mode, (draft)=>{
            if ('FREEHAND_LASSO' === draft.type) draft.isDragging = false;
        }));
    }
};
const usePanHandlers = ()=>{
    const uiState = useUiStateStore((state)=>state);
    const scene = useScene();
    const isPanningRef = (0, external_react_namespaceObject.useRef)(false);
    const panMethodRef = (0, external_react_namespaceObject.useRef)(null);
    const startPan = (0, external_react_namespaceObject.useCallback)((method)=>{
        if ('PAN' !== uiState.mode.type) {
            isPanningRef.current = true;
            panMethodRef.current = method;
            uiState.actions.setMode({
                type: 'PAN',
                showCursor: false
            });
        }
    }, [
        uiState.mode.type,
        uiState.actions
    ]);
    const endPan = (0, external_react_namespaceObject.useCallback)(()=>{
        if (isPanningRef.current) {
            isPanningRef.current = false;
            panMethodRef.current = null;
            uiState.actions.setMode({
                type: 'CURSOR',
                showCursor: true,
                mousedownItem: null
            });
        }
    }, [
        uiState.actions
    ]);
    const isEmptyArea = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (!uiState.rendererEl || e.target !== uiState.rendererEl) return false;
        const itemAtTile = getItemAtTile({
            tile: uiState.mouse.position.tile,
            scene
        });
        return !itemAtTile;
    }, [
        uiState.rendererEl,
        uiState.mouse.position.tile,
        scene
    ]);
    const handleMouseDown = (0, external_react_namespaceObject.useCallback)((e)=>{
        const panSettings = uiState.panSettings;
        if (1 === e.button && panSettings.middleClickPan) {
            e.preventDefault();
            startPan('middle');
            return true;
        }
        if (2 === e.button && panSettings.rightClickPan) {
            e.preventDefault();
            startPan('right');
            return true;
        }
        if (0 === e.button) {
            if (panSettings.ctrlClickPan && e.ctrlKey) {
                e.preventDefault();
                startPan('ctrl');
                return true;
            }
            if (panSettings.altClickPan && e.altKey) {
                e.preventDefault();
                startPan('alt');
                return true;
            }
            if (panSettings.emptyAreaClickPan && isEmptyArea(e)) {
                startPan('empty');
                return true;
            }
        }
        return false;
    }, [
        uiState.panSettings,
        startPan,
        isEmptyArea
    ]);
    const handleMouseUp = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (isPanningRef.current) {
            endPan();
            return true;
        }
        return false;
    }, [
        endPan
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const handleKeyDown = (e)=>{
            const target = e.target;
            if ('INPUT' === target.tagName || 'TEXTAREA' === target.tagName || 'true' === target.contentEditable || target.closest('.ql-editor')) return;
            const panSettings = uiState.panSettings;
            const speed = panSettings.keyboardPanSpeed;
            let dx = 0;
            let dy = 0;
            if (panSettings.arrowKeysPan) {
                if ('ArrowUp' === e.key) {
                    dy = speed;
                    e.preventDefault();
                } else if ('ArrowDown' === e.key) {
                    dy = -speed;
                    e.preventDefault();
                } else if ('ArrowLeft' === e.key) {
                    dx = speed;
                    e.preventDefault();
                } else if ('ArrowRight' === e.key) {
                    dx = -speed;
                    e.preventDefault();
                }
            }
            if (panSettings.wasdPan) {
                const key = e.key.toLowerCase();
                if ('w' === key) {
                    dy = speed;
                    e.preventDefault();
                } else if ('s' === key) {
                    dy = -speed;
                    e.preventDefault();
                } else if ('a' === key) {
                    dx = speed;
                    e.preventDefault();
                } else if ('d' === key) {
                    dx = -speed;
                    e.preventDefault();
                }
            }
            if (panSettings.ijklPan) {
                const key = e.key.toLowerCase();
                if ('i' === key) {
                    dy = speed;
                    e.preventDefault();
                } else if ('k' === key) {
                    dy = -speed;
                    e.preventDefault();
                } else if ('j' === key) {
                    dx = speed;
                    e.preventDefault();
                } else if ('l' === key) {
                    dx = -speed;
                    e.preventDefault();
                }
            }
            if (0 !== dx || 0 !== dy) {
                const newPosition = CoordsUtils.add(uiState.scroll.position, {
                    x: dx,
                    y: dy
                });
                uiState.actions.setScroll({
                    position: newPosition,
                    offset: uiState.scroll.offset
                });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return ()=>window.removeEventListener('keydown', handleKeyDown);
    }, [
        uiState.panSettings,
        uiState.scroll,
        uiState.actions
    ]);
    return {
        handleMouseDown,
        handleMouseUp,
        isPanning: isPanningRef.current
    };
};
const modes = {
    CURSOR: Cursor,
    DRAG_ITEMS: DragItems,
    'RECTANGLE.DRAW': DrawRectangle,
    'RECTANGLE.TRANSFORM': TransformRectangle,
    CONNECTOR: Connector,
    PAN: Pan,
    PLACE_ICON: PlaceIcon,
    TEXTBOX: TextBox,
    LASSO: Lasso,
    FREEHAND_LASSO: FreehandLasso
};
const getModeFunction = (mode, e)=>{
    switch(e.type){
        case 'mousemove':
            return mode.mousemove;
        case 'mousedown':
            return mode.mousedown;
        case 'mouseup':
            return mode.mouseup;
        default:
            return null;
    }
};
const useInteractionManager = ()=>{
    const rendererRef = (0, external_react_namespaceObject.useRef)(void 0);
    const reducerTypeRef = (0, external_react_namespaceObject.useRef)(void 0);
    const uiState = useUiStateStore((state)=>state);
    const model = useModelStore((state)=>state);
    const scene = useScene();
    const { size: rendererSize } = useResizeObserver(uiState.rendererEl);
    const { undo, redo, canUndo, canRedo } = useHistory();
    const { createTextBox } = scene;
    const { handleMouseDown: handlePanMouseDown, handleMouseUp: handlePanMouseUp } = usePanHandlers();
    (0, external_react_namespaceObject.useEffect)(()=>{
        const handleKeyDown = (e)=>{
            if ('Escape' === e.key) {
                e.preventDefault();
                if (uiState.itemControls) return void uiState.actions.setItemControls(null);
                if ('CONNECTOR' === uiState.mode.type) {
                    const connectorMode = uiState.mode;
                    const isConnectionInProgress = 'click' === uiState.connectorInteractionMode && connectorMode.isConnecting || 'drag' === uiState.connectorInteractionMode && null !== connectorMode.id;
                    if (isConnectionInProgress && connectorMode.id) {
                        scene.deleteConnector(connectorMode.id);
                        uiState.actions.setMode({
                            type: 'CONNECTOR',
                            showCursor: true,
                            id: null,
                            startAnchor: void 0,
                            isConnecting: false
                        });
                    }
                }
                return;
            }
            const target = e.target;
            if ('INPUT' === target.tagName || 'TEXTAREA' === target.tagName || 'true' === target.contentEditable || target.closest('.ql-editor')) return;
            const isCtrlOrCmd = e.ctrlKey || e.metaKey;
            if (isCtrlOrCmd && 'z' === e.key.toLowerCase() && !e.shiftKey) {
                e.preventDefault();
                if (canUndo) undo();
            }
            if (isCtrlOrCmd && ('y' === e.key.toLowerCase() || 'z' === e.key.toLowerCase() && e.shiftKey)) {
                e.preventDefault();
                if (canRedo) redo();
            }
            if ('F1' === e.key) {
                e.preventDefault();
                uiState.actions.setDialog(DialogTypeEnum.HELP);
            }
            const hotkeyMapping = HOTKEY_PROFILES[uiState.hotkeyProfile];
            const key = e.key.toLowerCase();
            if ('i' === key && uiState.itemControls && 'id' in uiState.itemControls && 'ITEM' === uiState.itemControls.type) {
                e.preventDefault();
                const event = new CustomEvent('quickIconChange');
                window.dispatchEvent(event);
            }
            if (hotkeyMapping.select && key === hotkeyMapping.select) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'CURSOR',
                    showCursor: true,
                    mousedownItem: null
                });
            } else if (hotkeyMapping.pan && key === hotkeyMapping.pan) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'PAN',
                    showCursor: false
                });
                uiState.actions.setItemControls(null);
            } else if (hotkeyMapping.addItem && key === hotkeyMapping.addItem) {
                e.preventDefault();
                uiState.actions.setItemControls({
                    type: 'ADD_ITEM'
                });
                uiState.actions.setMode({
                    type: 'PLACE_ICON',
                    showCursor: true,
                    id: null
                });
            } else if (hotkeyMapping.rectangle && key === hotkeyMapping.rectangle) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'RECTANGLE.DRAW',
                    showCursor: true,
                    id: null
                });
            } else if (hotkeyMapping.connector && key === hotkeyMapping.connector) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'CONNECTOR',
                    id: null,
                    showCursor: true
                });
            } else if (hotkeyMapping.text && key === hotkeyMapping.text) {
                e.preventDefault();
                const textBoxId = generateId();
                createTextBox({
                    ...TEXTBOX_DEFAULTS,
                    id: textBoxId,
                    tile: uiState.mouse.position.tile
                });
                uiState.actions.setMode({
                    type: 'TEXTBOX',
                    showCursor: false,
                    id: textBoxId
                });
            } else if (hotkeyMapping.lasso && key === hotkeyMapping.lasso) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'LASSO',
                    showCursor: true,
                    selection: null,
                    isDragging: false
                });
            } else if (hotkeyMapping.freehandLasso && key === hotkeyMapping.freehandLasso) {
                e.preventDefault();
                uiState.actions.setMode({
                    type: 'FREEHAND_LASSO',
                    showCursor: true,
                    path: [],
                    selection: null,
                    isDragging: false
                });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return ()=>window.removeEventListener('keydown', handleKeyDown);
    }, [
        undo,
        redo,
        canUndo,
        canRedo,
        uiState.hotkeyProfile,
        uiState.actions,
        createTextBox,
        uiState.mouse.position.tile,
        scene,
        uiState.itemControls,
        uiState.mode,
        uiState.connectorInteractionMode
    ]);
    const onMouseEvent = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (!rendererRef.current) return;
        if ('mousedown' === e.type && handlePanMouseDown(e)) return;
        if ('mouseup' === e.type && handlePanMouseUp(e)) return;
        const mode = modes[uiState.mode.type];
        const modeFunction = getModeFunction(mode, e);
        if (!modeFunction) return;
        const nextMouse = getMouse({
            interactiveElement: rendererRef.current,
            zoom: uiState.zoom,
            scroll: uiState.scroll,
            lastMouse: uiState.mouse,
            mouseEvent: e,
            rendererSize
        });
        uiState.actions.setMouse(nextMouse);
        const baseState = {
            model,
            scene,
            uiState,
            rendererRef: rendererRef.current,
            rendererSize,
            isRendererInteraction: rendererRef.current === e.target
        };
        if (reducerTypeRef.current !== uiState.mode.type) {
            const prevReducer = reducerTypeRef.current ? modes[reducerTypeRef.current] : null;
            if (prevReducer && prevReducer.exit) prevReducer.exit(baseState);
            if (mode.entry) mode.entry(baseState);
        }
        modeFunction(baseState);
        reducerTypeRef.current = uiState.mode.type;
    }, [
        model,
        scene,
        uiState,
        rendererSize,
        handlePanMouseDown,
        handlePanMouseUp
    ]);
    const onContextMenu = (0, external_react_namespaceObject.useCallback)((e)=>{
        e.preventDefault();
        if (uiState.panSettings.rightClickPan) return;
        const itemAtTile = getItemAtTile({
            tile: uiState.mouse.position.tile,
            scene
        });
        if (itemAtTile) uiState.actions.setContextMenu({
            type: 'ITEM',
            item: itemAtTile,
            tile: uiState.mouse.position.tile
        });
        else uiState.actions.setContextMenu({
            type: 'EMPTY',
            tile: uiState.mouse.position.tile
        });
    }, [
        uiState.mouse,
        scene,
        uiState.actions,
        uiState.panSettings
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if ('INTERACTIONS_DISABLED' === uiState.mode.type) return;
        const el = window;
        const onTouchStart = (e)=>{
            onMouseEvent({
                ...e,
                clientX: Math.floor(e.touches[0].clientX),
                clientY: Math.floor(e.touches[0].clientY),
                type: 'mousedown',
                button: 0
            });
        };
        const onTouchMove = (e)=>{
            onMouseEvent({
                ...e,
                clientX: Math.floor(e.touches[0].clientX),
                clientY: Math.floor(e.touches[0].clientY),
                type: 'mousemove',
                button: 0
            });
        };
        const onTouchEnd = (e)=>{
            onMouseEvent({
                ...e,
                clientX: 0,
                clientY: 0,
                type: 'mouseup',
                button: 0
            });
        };
        const onScroll = (e)=>{
            const zoomToCursor = uiState.zoomSettings.zoomToCursor;
            const oldZoom = uiState.zoom;
            let newZoom;
            newZoom = e.deltaY > 0 ? decrementZoom(oldZoom) : incrementZoom(oldZoom);
            if (newZoom === oldZoom) return;
            if (zoomToCursor && rendererRef.current && rendererSize) {
                const rect = rendererRef.current.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                const mouseY = e.clientY - rect.top;
                const mouseRelativeToCenterX = mouseX - rendererSize.width / 2;
                const mouseRelativeToCenterY = mouseY - rendererSize.height / 2;
                const worldX = (mouseRelativeToCenterX - uiState.scroll.position.x) / oldZoom;
                const worldY = (mouseRelativeToCenterY - uiState.scroll.position.y) / oldZoom;
                const newScrollX = mouseRelativeToCenterX - worldX * newZoom;
                const newScrollY = mouseRelativeToCenterY - worldY * newZoom;
                uiState.actions.setZoom(newZoom);
                uiState.actions.setScroll({
                    position: {
                        x: newScrollX,
                        y: newScrollY
                    },
                    offset: uiState.scroll.offset
                });
            } else uiState.actions.setZoom(newZoom);
        };
        el.addEventListener('mousemove', onMouseEvent);
        el.addEventListener('mousedown', onMouseEvent);
        el.addEventListener('mouseup', onMouseEvent);
        el.addEventListener('contextmenu', onContextMenu);
        el.addEventListener('touchstart', onTouchStart);
        el.addEventListener('touchmove', onTouchMove);
        el.addEventListener('touchend', onTouchEnd);
        uiState.rendererEl?.addEventListener('wheel', onScroll, {
            passive: true
        });
        return ()=>{
            el.removeEventListener('mousemove', onMouseEvent);
            el.removeEventListener('mousedown', onMouseEvent);
            el.removeEventListener('mouseup', onMouseEvent);
            el.removeEventListener('contextmenu', onContextMenu);
            el.removeEventListener('touchstart', onTouchStart);
            el.removeEventListener('touchmove', onTouchMove);
            el.removeEventListener('touchend', onTouchEnd);
            uiState.rendererEl?.removeEventListener('wheel', onScroll);
        };
    }, [
        uiState.editorMode,
        onMouseEvent,
        uiState.mode.type,
        onContextMenu,
        uiState.actions,
        uiState.rendererEl,
        uiState.zoom,
        uiState.scroll,
        uiState.zoomSettings,
        rendererSize
    ]);
    const setInteractionsElement = (0, external_react_namespaceObject.useCallback)((element)=>{
        rendererRef.current = element;
    }, []);
    return {
        setInteractionsElement
    };
};
const external_gsap_namespaceObject = require("gsap");
var external_gsap_default = /*#__PURE__*/ __webpack_require__.n(external_gsap_namespaceObject);
const grid_tile_bg_namespaceObject = require("./static/svg/grid-tile-bg.svg");
const Grid = ()=>{
    const elementRef = (0, external_react_namespaceObject.useRef)(null);
    const { size } = useResizeObserver(elementRef.current);
    const [isFirstRender, setIsFirstRender] = (0, external_react_namespaceObject.useState)(true);
    const scroll = useUiStateStore((state)=>state.scroll);
    const zoom = useUiStateStore((state)=>state.zoom);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!elementRef.current) return;
        const tileSize = SizeUtils.multiply(PROJECTED_TILE_SIZE, zoom);
        const elSize = elementRef.current.getBoundingClientRect();
        const backgroundPosition = {
            width: elSize.width / 2 + scroll.position.x + tileSize.width / 2,
            height: elSize.height / 2 + scroll.position.y
        };
        external_gsap_default().to(elementRef.current, {
            duration: isFirstRender ? 0 : 0.016,
            ease: 'none',
            backgroundSize: `${tileSize.width}px ${2 * tileSize.height}px`,
            backgroundPosition: `${backgroundPosition.width}px ${backgroundPosition.height}px`
        });
        if (isFirstRender) setIsFirstRender(false);
    }, [
        scroll,
        zoom,
        isFirstRender,
        size
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            pointerEvents: 'none'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            ref: elementRef,
            sx: {
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: `repeat url("${grid_tile_bg_namespaceObject}")`
            }
        })
    });
};
const Svg = ({ children, style, viewboxSize, ...rest })=>{
    const dimensionProps = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!viewboxSize) return {};
        return {
            viewBox: `0 0 ${viewboxSize.width} ${viewboxSize.height}`,
            width: `${viewboxSize.width}px`,
            height: `${viewboxSize.height}px`
        };
    }, [
        viewboxSize
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        style: style,
        ...dimensionProps,
        ...rest,
        children: children
    });
};
const useIsoProjection = ({ from, to, originOverride, orientation })=>{
    const gridSize = (0, external_react_namespaceObject.useMemo)(()=>({
            width: Math.abs(from.x - to.x) + 1,
            height: Math.abs(from.y - to.y) + 1
        }), [
        from,
        to
    ]);
    const origin = (0, external_react_namespaceObject.useMemo)(()=>{
        if (originOverride) return originOverride;
        const boundingBox = getBoundingBox([
            from,
            to
        ]);
        return boundingBox[3];
    }, [
        from,
        to,
        originOverride
    ]);
    const position = (0, external_react_namespaceObject.useMemo)(()=>{
        const pos = getTilePosition({
            tile: origin,
            origin: 'Y' === orientation ? 'TOP' : 'LEFT'
        });
        return pos;
    }, [
        origin,
        orientation
    ]);
    const pxSize = (0, external_react_namespaceObject.useMemo)(()=>({
            width: gridSize.width * UNPROJECTED_TILE_SIZE,
            height: gridSize.height * UNPROJECTED_TILE_SIZE
        }), [
        gridSize
    ]);
    return {
        css: {
            position: 'absolute',
            left: position.x,
            top: position.y,
            width: `${pxSize.width}px`,
            height: `${pxSize.height}px`,
            transform: getIsoProjectionCss(orientation),
            transformOrigin: 'top left'
        },
        position,
        gridSize,
        pxSize
    };
};
const IsoTileArea = ({ from, to, fill = 'none', cornerRadius = 0, stroke })=>{
    const { css, pxSize } = useIsoProjection({
        from,
        to
    });
    const strokeParams = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!stroke) return {};
        const params = {
            stroke: stroke.color,
            strokeWidth: stroke.width
        };
        if (stroke.dashArray) params.strokeDasharray = stroke.dashArray;
        return params;
    }, [
        stroke
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Svg, {
        viewboxSize: pxSize,
        style: css,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("rect", {
            width: pxSize.width,
            height: pxSize.height,
            fill: fill,
            rx: cornerRadius,
            ...strokeParams
        })
    });
};
const Cursor_Cursor = ()=>{
    const theme = (0, material_namespaceObject.useTheme)();
    const tile = useUiStateStore((state)=>state.mouse.position.tile);
    const zoom = useUiStateStore((state)=>state.zoom);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IsoTileArea, {
        from: tile,
        to: tile,
        fill: external_chroma_js_default()(theme.palette.primary.main).alpha(0.5).css(),
        cornerRadius: 10 * zoom
    });
};
const IsometricIcon = ({ url, scale = 1, onImageLoaded })=>{
    const ref = (0, external_react_namespaceObject.useRef)(null);
    const { size, observe, disconnect } = useResizeObserver();
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!ref.current) return;
        observe(ref.current);
        return disconnect;
    }, [
        observe,
        disconnect
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        ref: ref,
        component: "img",
        onLoad: onImageLoaded,
        src: url,
        sx: {
            position: 'absolute',
            width: 0.8 * PROJECTED_TILE_SIZE.width * scale,
            top: -size.height,
            left: -size.width / 2,
            pointerEvents: 'none'
        }
    });
};
const NonIsometricIcon = ({ icon })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            pointerEvents: 'none'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            sx: {
                position: 'absolute',
                left: -PROJECTED_TILE_SIZE.width / 2,
                top: -PROJECTED_TILE_SIZE.height / 2,
                transformOrigin: 'top left',
                transform: getIsoProjectionCss()
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                component: "img",
                src: icon.url,
                alt: `icon-${icon.id}`,
                sx: {
                    width: 0.7 * PROJECTED_TILE_SIZE.width * (icon.scale || 1)
                }
            })
        })
    });
const useIcon = (id)=>{
    const [hasLoaded, setHasLoaded] = external_react_default().useState(false);
    const icons = useModelStore((state)=>state.icons);
    const icon = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!id) return DEFAULT_ICON;
        const item = getItemById(icons, id);
        return item ? item.value : DEFAULT_ICON;
    }, [
        icons,
        id
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        setHasLoaded(false);
    }, [
        icon.url
    ]);
    const iconComponent = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!icon.isIsometric) {
            setHasLoaded(true);
            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(NonIsometricIcon, {
                icon: icon
            });
        }
        return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IsometricIcon, {
            url: icon.url,
            scale: icon.scale || 1,
            onImageLoaded: ()=>{
                setHasLoaded(true);
            }
        });
    }, [
        icon
    ]);
    return {
        icon,
        iconComponent,
        hasLoaded
    };
};
const useModelItem = (id)=>{
    const model = useModelStore((state)=>state);
    const modelItem = (0, external_react_namespaceObject.useMemo)(()=>{
        const item = getItemById(model.items, id);
        return item ? item.value : null;
    }, [
        id,
        model.items
    ]);
    return modelItem;
};
const Gradient = ({ sx })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            background: 'linear-gradient(0deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 5%, rgba(255,255,255,0) 100%)',
            ...sx
        }
    });
const icons_material_namespaceObject = require("@mui/icons-material");
const ExpandButton = ({ isExpanded, onClick, sx })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
        sx: {
            px: 0.5,
            py: 0,
            height: 'auto',
            minWidth: 0,
            fontSize: '0.7em',
            bottom: 5,
            right: 5,
            color: 'common.white',
            ...sx
        },
        onClick: onClick,
        children: isExpanded ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ExpandLess, {
            sx: {
                color: 'common.white'
            }
        }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ExpandMore, {
            sx: {
                color: 'common.white'
            }
        })
    });
const CONNECTOR_DOT_SIZE = 3;
const Label = ({ children, maxWidth, maxHeight, expandDirection = 'CENTER', labelHeight = 0, sx, showLine = true })=>{
    const contentRef = (0, external_react_namespaceObject.useRef)(null);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            position: 'absolute',
            width: maxWidth
        },
        children: [
            labelHeight > 0 && showLine && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                component: "svg",
                viewBox: `0 0 ${CONNECTOR_DOT_SIZE} ${labelHeight}`,
                width: CONNECTOR_DOT_SIZE,
                sx: {
                    position: 'absolute',
                    top: -labelHeight,
                    left: -CONNECTOR_DOT_SIZE / 2,
                    pointerEvents: 'none'
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("line", {
                    x1: CONNECTOR_DOT_SIZE / 2,
                    y1: 0,
                    x2: CONNECTOR_DOT_SIZE / 2,
                    y2: labelHeight,
                    strokeDasharray: `0, ${2 * CONNECTOR_DOT_SIZE}`,
                    stroke: "black",
                    strokeWidth: CONNECTOR_DOT_SIZE,
                    strokeLinecap: "round"
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                ref: contentRef,
                sx: {
                    position: 'absolute',
                    display: 'inline-block',
                    bgcolor: 'common.white',
                    border: '1px solid',
                    borderColor: 'grey.400',
                    borderRadius: 2,
                    py: 1,
                    px: 1.5,
                    transformOrigin: 'bottom center',
                    transform: `translate(-50%, ${'BOTTOM' === expandDirection ? '-100%' : '-50%'})`,
                    overflow: 'hidden',
                    ...sx
                },
                style: {
                    maxHeight,
                    top: -labelHeight
                },
                children: children
            })
        ]
    });
};
const STANDARD_LABEL_HEIGHT = 80;
const ExpandableLabel = ({ children, onToggleExpand, ...rest })=>{
    const forceExpandLabels = useUiStateStore((state)=>state.expandLabels);
    const editorMode = useUiStateStore((state)=>state.editorMode);
    const labelSettings = useUiStateStore((state)=>state.labelSettings);
    const [isExpanded, setIsExpanded] = (0, external_react_namespaceObject.useState)(false);
    const contentRef = (0, external_react_namespaceObject.useRef)(null);
    const { observe, size: contentSize } = useResizeObserver();
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!contentRef.current) return;
        observe(contentRef.current);
    }, [
        observe
    ]);
    const effectiveExpanded = (0, external_react_namespaceObject.useMemo)(()=>{
        const shouldForceExpand = forceExpandLabels && 'NON_INTERACTIVE' === editorMode;
        return shouldForceExpand || isExpanded;
    }, [
        forceExpandLabels,
        isExpanded,
        editorMode
    ]);
    const containerMaxHeight = (0, external_react_namespaceObject.useMemo)(()=>effectiveExpanded ? void 0 : STANDARD_LABEL_HEIGHT, [
        effectiveExpanded
    ]);
    const isContentTruncated = (0, external_react_namespaceObject.useMemo)(()=>!effectiveExpanded && contentSize.height >= STANDARD_LABEL_HEIGHT - 10, [
        effectiveExpanded,
        contentSize.height
    ]);
    const overflowBehavior = (0, external_react_namespaceObject.useMemo)(()=>{
        if ('NON_INTERACTIVE' === editorMode) return 'visible';
        return effectiveExpanded ? 'scroll' : 'hidden';
    }, [
        editorMode,
        effectiveExpanded
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        contentRef.current?.scrollTo({
            top: 0
        });
    }, [
        effectiveExpanded
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Label, {
        ...rest,
        maxHeight: containerMaxHeight,
        maxWidth: effectiveExpanded ? 1.5 * rest.maxWidth : rest.maxWidth,
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                ref: contentRef,
                sx: {
                    '&::-webkit-scrollbar': {
                        display: 'none'
                    },
                    pb: isContentTruncated || isExpanded ? labelSettings.expandButtonPadding : 0
                },
                style: {
                    overflowY: overflowBehavior,
                    maxHeight: containerMaxHeight
                },
                children: [
                    children,
                    isContentTruncated && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Gradient, {
                        sx: {
                            position: 'absolute',
                            width: '100%',
                            height: 50,
                            bottom: 0,
                            left: 0
                        }
                    })
                ]
            }),
            'NON_INTERACTIVE' !== editorMode && (!isExpanded && isContentTruncated || isExpanded) && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ExpandButton, {
                sx: {
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    m: 0.5
                },
                isExpanded: isExpanded,
                onClick: ()=>{
                    setIsExpanded(!isExpanded);
                    onToggleExpand?.(!isExpanded);
                }
            })
        ]
    });
};
const external_react_quill_new_namespaceObject = require("react-quill-new");
var external_react_quill_new_default = /*#__PURE__*/ __webpack_require__.n(external_react_quill_new_namespaceObject);
class RichTextEditorErrorBoundary extends external_react_namespaceObject.Component {
    static getDerivedStateFromError(error) {
        if (error.message.includes('removeChild') || error.message.includes('insertBefore') || error.message.includes('appendChild')) return {
            hasError: true,
            errorCount: 0
        };
        return null;
    }
    componentDidCatch(error, errorInfo) {
        if (error.message.includes('removeChild') || error.message.includes('insertBefore') || error.message.includes('appendChild')) {
            console.warn('RichTextEditor DOM manipulation error caught and handled:', {
                message: error.message,
                componentStack: errorInfo.componentStack
            });
            this.setState((prevState)=>({
                    errorCount: prevState.errorCount + 1
                }));
            if (this.state.errorCount > 3) return void console.error('Too many RichTextEditor errors, showing fallback');
            setTimeout(()=>{
                this.setState({
                    hasError: false
                });
            }, 0);
        }
    }
    componentDidUpdate(_prevProps, prevState) {
        if (prevState.hasError && !this.state.hasError) this.setState({
            errorCount: 0
        });
    }
    render() {
        if (this.state.hasError && this.state.errorCount > 3) return this.props.fallback || /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("div", {
            style: {
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: '#f9f9f9',
                color: '#666'
            },
            children: "Rich text editor temporarily unavailable"
        });
        return this.props.children;
    }
    constructor(props){
        super(props);
        this.state = {
            hasError: false,
            errorCount: 0
        };
    }
}
const RichTextEditor_RichTextEditorErrorBoundary = RichTextEditorErrorBoundary;
const RichTextEditor_tools = [
    'bold',
    'italic',
    'underline',
    'strike',
    'link',
    {
        header: [
            1,
            2,
            3,
            false
        ]
    },
    {
        list: 'ordered'
    },
    {
        list: 'bullet'
    },
    'blockquote',
    'code-block'
];
const formats = [
    'bold',
    'italic',
    'underline',
    'strike',
    'link',
    'header',
    'list',
    'bullet',
    'blockquote',
    'code-block'
];
const RichTextEditor = ({ value, onChange, readOnly, height = 120, styles })=>{
    const modules = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!readOnly) return {
            toolbar: RichTextEditor_tools
        };
        return {
            toolbar: false
        };
    }, [
        readOnly
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(RichTextEditor_RichTextEditorErrorBoundary, {
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            sx: {
                '.ql-toolbar.ql-snow': {
                    border: 'none',
                    pt: 0,
                    px: 0,
                    pb: 1
                },
                '.ql-toolbar.ql-snow + .ql-container.ql-snow': {
                    border: '1px solid',
                    borderColor: 'grey.300',
                    borderTop: 'auto',
                    borderRadius: 1.5,
                    height,
                    color: 'text.secondary'
                },
                '.ql-container.ql-snow': {
                    ...readOnly ? {
                        border: 'none'
                    } : {},
                    ...styles
                },
                '.ql-editor': {
                    whiteSpace: 'pre-wrap',
                    ...readOnly ? {
                        p: 0
                    } : {},
                    padding: '12px 15px'
                },
                '.ql-tooltip': {
                    zIndex: 1000
                }
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(external_react_quill_new_default(), {
                theme: "snow",
                value: value ?? '',
                readOnly: readOnly,
                onChange: onChange,
                formats: formats,
                modules: modules
            })
        })
    });
};
const Node = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ node, order })=>{
    const modelItem = useModelItem(node.id);
    const { iconComponent } = useIcon(modelItem?.icon);
    const position = (0, external_react_namespaceObject.useMemo)(()=>getTilePosition({
            tile: node.tile,
            origin: 'BOTTOM'
        }), [
        node.tile
    ]);
    const description = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!modelItem || void 0 === modelItem.description || modelItem.description === MARKDOWN_EMPTY_VALUE) return null;
        return modelItem.description;
    }, [
        modelItem?.description
    ]);
    if (!modelItem) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'absolute',
            zIndex: order
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
            sx: {
                position: 'absolute'
            },
            style: {
                left: position.x,
                top: position.y
            },
            children: [
                (modelItem?.name || description) && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                    sx: {
                        position: 'absolute'
                    },
                    style: {
                        bottom: PROJECTED_TILE_SIZE.height / 2
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ExpandableLabel, {
                        maxWidth: 250,
                        expandDirection: "BOTTOM",
                        labelHeight: node.labelHeight ?? DEFAULT_LABEL_HEIGHT,
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                            spacing: 1,
                            children: [
                                modelItem.name && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    fontWeight: 600,
                                    children: modelItem.name
                                }),
                                modelItem.description && modelItem.description !== MARKDOWN_EMPTY_VALUE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(RichTextEditor, {
                                    value: modelItem.description,
                                    readOnly: true
                                })
                            ]
                        })
                    })
                }),
                iconComponent && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                    sx: {
                        position: 'absolute',
                        pointerEvents: 'none'
                    },
                    children: iconComponent
                })
            ]
        })
    });
});
const Nodes = ({ nodes })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            ...nodes
        ].reverse().map((node)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Node, {
                order: -node.tile.x - node.tile.y,
                node: node
            }, node.id))
    });
const useColor = (colorId)=>{
    const { colors } = useScene();
    const color = (0, external_react_namespaceObject.useMemo)(()=>{
        if (void 0 === colorId) return colors.length > 0 ? colors[0] : null;
        const item = getItemById(colors, colorId);
        return item ? item.value : null;
    }, [
        colorId,
        colors
    ]);
    return color;
};
const Rectangle = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ from, to, color: colorId, customColor })=>{
    const predefinedColor = useColor(colorId);
    const color = customColor ? {
        value: customColor
    } : predefinedColor;
    if (!color) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IsoTileArea, {
        from: from,
        to: to,
        fill: color.value,
        cornerRadius: 22,
        stroke: {
            color: getColorVariant(color.value, 'dark', {
                grade: 2
            }),
            width: 1
        }
    });
});
const Rectangles = ({ rectangles })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            ...rectangles
        ].reverse().map((rectangle)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Rectangle, {
                ...rectangle
            }, rectangle.id))
    });
const Circle = ({ tile, radius, ...rest })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("circle", {
        cx: tile.x,
        cy: tile.y,
        r: radius,
        ...rest
    });
const useConnector = (id)=>{
    const { connectors } = useScene();
    const connector = (0, external_react_namespaceObject.useMemo)(()=>{
        const item = getItemById(connectors, id);
        return item ? item.value : null;
    }, [
        connectors,
        id
    ]);
    return connector;
};
const Connector_Connector = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ connector: _connector, isSelected })=>{
    const theme = (0, material_namespaceObject.useTheme)();
    const predefinedColor = useColor(_connector.color);
    const { currentView } = useScene();
    const connector = useConnector(_connector.id);
    if (!connector) return null;
    const color = connector.customColor ? {
        value: connector.customColor
    } : predefinedColor;
    if (!color) return null;
    const { css, pxSize } = useIsoProjection({
        ...connector.path.rectangle
    });
    const drawOffset = (0, external_react_namespaceObject.useMemo)(()=>({
            x: UNPROJECTED_TILE_SIZE / 2,
            y: UNPROJECTED_TILE_SIZE / 2
        }), []);
    const connectorWidthPx = (0, external_react_namespaceObject.useMemo)(()=>UNPROJECTED_TILE_SIZE / 100 * connector.width, [
        connector.width
    ]);
    const pathString = (0, external_react_namespaceObject.useMemo)(()=>connector.path.tiles.reduce((acc, tile)=>`${acc} ${tile.x * UNPROJECTED_TILE_SIZE + drawOffset.x},${tile.y * UNPROJECTED_TILE_SIZE + drawOffset.y}`, ''), [
        connector.path.tiles,
        drawOffset
    ]);
    const offsetPaths = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!connector.lineType || 'SINGLE' === connector.lineType) return null;
        const tiles = connector.path.tiles;
        if (tiles.length < 2) return null;
        const offset = 3 * connectorWidthPx;
        const path1Points = [];
        const path2Points = [];
        for(let i = 0; i < tiles.length; i++){
            const curr = tiles[i];
            let dx = 0, dy = 0;
            if (i > 0 && i < tiles.length - 1) {
                const prev = tiles[i - 1];
                const next = tiles[i + 1];
                const dx1 = curr.x - prev.x;
                const dy1 = curr.y - prev.y;
                const dx2 = next.x - curr.x;
                const dy2 = next.y - curr.y;
                const avgDx = (dx1 + dx2) / 2;
                const avgDy = (dy1 + dy2) / 2;
                const len = Math.sqrt(avgDx * avgDx + avgDy * avgDy) || 1;
                dx = -avgDy / len;
                dy = avgDx / len;
            } else if (0 === i && tiles.length > 1) {
                const next = tiles[1];
                const dirX = next.x - curr.x;
                const dirY = next.y - curr.y;
                const len = Math.sqrt(dirX * dirX + dirY * dirY) || 1;
                dx = -dirY / len;
                dy = dirX / len;
            } else if (i === tiles.length - 1 && tiles.length > 1) {
                const prev = tiles[i - 1];
                const dirX = curr.x - prev.x;
                const dirY = curr.y - prev.y;
                const len = Math.sqrt(dirX * dirX + dirY * dirY) || 1;
                dx = -dirY / len;
                dy = dirX / len;
            }
            const x = curr.x * UNPROJECTED_TILE_SIZE + drawOffset.x;
            const y = curr.y * UNPROJECTED_TILE_SIZE + drawOffset.y;
            path1Points.push(`${x + dx * offset},${y + dy * offset}`);
            path2Points.push(`${x - dx * offset},${y - dy * offset}`);
        }
        return {
            path1: path1Points.join(' '),
            path2: path2Points.join(' ')
        };
    }, [
        connector.path.tiles,
        connector.lineType,
        connectorWidthPx,
        drawOffset
    ]);
    const anchorPositions = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!isSelected) return [];
        return connector.anchors.map((anchor)=>{
            const position = getAnchorTile(anchor, currentView);
            return {
                id: anchor.id,
                x: (connector.path.rectangle.from.x - position.x) * UNPROJECTED_TILE_SIZE + drawOffset.x,
                y: (connector.path.rectangle.from.y - position.y) * UNPROJECTED_TILE_SIZE + drawOffset.y
            };
        });
    }, [
        currentView,
        connector.path.rectangle,
        connector.anchors,
        drawOffset,
        isSelected
    ]);
    const directionIcon = (0, external_react_namespaceObject.useMemo)(()=>getConnectorDirectionIcon(connector.path.tiles), [
        connector.path.tiles
    ]);
    const strokeDashArray = (0, external_react_namespaceObject.useMemo)(()=>{
        switch(connector.style){
            case 'DASHED':
                return `${2 * connectorWidthPx}, ${2 * connectorWidthPx}`;
            case 'DOTTED':
                return `0, ${1.8 * connectorWidthPx}`;
            case 'SOLID':
            default:
                return 'none';
        }
    }, [
        connector.style,
        connectorWidthPx
    ]);
    const lineType = connector.lineType || 'SINGLE';
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        style: css,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Svg, {
            style: {
                transform: 'scale(-1, 1)'
            },
            viewboxSize: pxSize,
            children: [
                'SINGLE' === lineType ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: pathString,
                            stroke: theme.palette.common.white,
                            strokeWidth: 1.4 * connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeOpacity: 0.7,
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: pathString,
                            stroke: getColorVariant(color.value, 'dark', {
                                grade: 1
                            }),
                            strokeWidth: connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        })
                    ]
                }) : offsetPaths ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: offsetPaths.path1,
                            stroke: theme.palette.common.white,
                            strokeWidth: 1.4 * connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeOpacity: 0.7,
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: offsetPaths.path1,
                            stroke: getColorVariant(color.value, 'dark', {
                                grade: 1
                            }),
                            strokeWidth: connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: offsetPaths.path2,
                            stroke: theme.palette.common.white,
                            strokeWidth: 1.4 * connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeOpacity: 0.7,
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polyline", {
                            points: offsetPaths.path2,
                            stroke: getColorVariant(color.value, 'dark', {
                                grade: 1
                            }),
                            strokeWidth: connectorWidthPx,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeDasharray: strokeDashArray,
                            fill: "none"
                        })
                    ]
                }) : null,
                'DOUBLE_WITH_CIRCLE' === lineType && connector.path.tiles.length >= 2 && (()=>{
                    const midIndex = Math.floor(connector.path.tiles.length / 2);
                    const midTile = connector.path.tiles[midIndex];
                    const x = midTile.x * UNPROJECTED_TILE_SIZE + drawOffset.x;
                    const y = midTile.y * UNPROJECTED_TILE_SIZE + drawOffset.y;
                    let rotation = 0;
                    if (midIndex > 0 && midIndex < connector.path.tiles.length - 1) {
                        const prevTile = connector.path.tiles[midIndex - 1];
                        const nextTile = connector.path.tiles[midIndex + 1];
                        const dx = nextTile.x - prevTile.x;
                        const dy = nextTile.y - prevTile.y;
                        rotation = 180 / Math.PI * Math.atan2(dy, dx);
                    }
                    const circleRadiusX = 5 * connectorWidthPx;
                    const circleRadiusY = 4 * connectorWidthPx;
                    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)("g", {
                        transform: `translate(${x}, ${y}) rotate(${rotation})`,
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("ellipse", {
                                cx: 0,
                                cy: 0,
                                rx: circleRadiusX,
                                ry: circleRadiusY,
                                fill: "none",
                                stroke: getColorVariant(color.value, 'dark', {
                                    grade: 1
                                }),
                                strokeWidth: 0.8 * connectorWidthPx
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("ellipse", {
                                cx: 0,
                                cy: 0,
                                rx: circleRadiusX,
                                ry: circleRadiusY,
                                fill: "none",
                                stroke: theme.palette.common.white,
                                strokeWidth: 1.2 * connectorWidthPx,
                                strokeOpacity: 0.5
                            })
                        ]
                    });
                })(),
                anchorPositions.map((anchor)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)("g", {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Circle, {
                                tile: anchor,
                                radius: 18,
                                fill: theme.palette.common.white,
                                fillOpacity: 0.7
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Circle, {
                                tile: anchor,
                                radius: 12,
                                stroke: theme.palette.common.black,
                                fill: theme.palette.common.white,
                                strokeWidth: 6
                            })
                        ]
                    }, anchor.id)),
                directionIcon && false !== connector.showArrow && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("g", {
                    transform: `translate(${directionIcon.x}, ${directionIcon.y})`,
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("g", {
                        transform: `rotate(${directionIcon.rotation})`,
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("polygon", {
                            fill: "black",
                            stroke: theme.palette.common.white,
                            strokeWidth: 4,
                            points: "17.58,17.01 0,-17.01 -17.58,17.01"
                        })
                    })
                })
            ]
        })
    });
});
const Connectors = ({ connectors })=>{
    const itemControls = useUiStateStore((state)=>state.itemControls);
    const mode = useUiStateStore((state)=>state.mode);
    const selectedConnectorId = (0, external_react_namespaceObject.useMemo)(()=>{
        if ('CONNECTOR' === mode.type) return mode.id;
        if (itemControls?.type === 'CONNECTOR') return itemControls.id;
        return null;
    }, [
        mode,
        itemControls
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            ...connectors
        ].reverse().map((connector)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Connector_Connector, {
                connector: connector,
                isSelected: selectedConnectorId === connector.id
            }, connector.id))
    });
};
const migrateLegacyLabels = (connector)=>{
    const labels = [];
    if (connector.startLabel) labels.push({
        id: generateId(),
        text: connector.startLabel,
        position: 10,
        height: connector.startLabelHeight,
        line: '1'
    });
    if (connector.description) labels.push({
        id: generateId(),
        text: connector.description,
        position: 50,
        height: connector.centerLabelHeight,
        line: '1'
    });
    if (connector.endLabel) labels.push({
        id: generateId(),
        text: connector.endLabel,
        position: 90,
        height: connector.endLabelHeight,
        line: '1'
    });
    return labels;
};
const getConnectorLabels = (connector)=>{
    if (connector.labels && connector.labels.length > 0) return connector.labels;
    return migrateLegacyLabels(connector);
};
const getLabelTileIndex = (pathLength, position)=>{
    if (0 === pathLength) return 0;
    const index = Math.round(position / 100 * (pathLength - 1));
    return Math.max(0, Math.min(index, pathLength - 1));
};
const ConnectorLabel = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ connector: sceneConnector })=>{
    const connector = useConnector(sceneConnector.id);
    const labels = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!connector) return [];
        return getConnectorLabels(connector);
    }, [
        connector
    ]);
    const labelPositions = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!connector) return [];
        return labels.map((label)=>{
            const tileIndex = getLabelTileIndex(sceneConnector.path.tiles.length, label.position);
            const tile = sceneConnector.path.tiles[tileIndex];
            if (!tile) return null;
            let position = getTilePosition({
                tile: connectorPathTileToGlobal(tile, sceneConnector.path.rectangle.from)
            });
            const lineType = connector.lineType || 'SINGLE';
            if (('DOUBLE' === lineType || 'DOUBLE_WITH_CIRCLE' === lineType) && '2' === label.line) {
                const { tiles } = sceneConnector.path;
                if (tileIndex > 0 && tileIndex < tiles.length - 1) {
                    const prev = tiles[tileIndex - 1];
                    const next = tiles[tileIndex + 1];
                    const dx = next.x - prev.x;
                    const dy = next.y - prev.y;
                    const len = Math.sqrt(dx * dx + dy * dy) || 1;
                    const connectorWidthPx = UNPROJECTED_TILE_SIZE / 100 * (connector.width || 15);
                    const offset = 3 * connectorWidthPx;
                    const perpX = -dy / len;
                    const perpY = dx / len;
                    position = {
                        x: position.x - perpX * offset,
                        y: position.y - perpY * offset
                    };
                }
            }
            return {
                label,
                position
            };
        }).filter((item)=>null !== item);
    }, [
        labels,
        sceneConnector.path,
        connector?.lineType,
        connector?.width
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: labelPositions.map(({ label, position })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    position: 'absolute',
                    pointerEvents: 'none'
                },
                style: {
                    maxWidth: PROJECTED_TILE_SIZE.width,
                    left: position.x,
                    top: position.y
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Label, {
                    maxWidth: 150,
                    labelHeight: label.height || 0,
                    showLine: false !== label.showLine,
                    sx: {
                        py: 0.75,
                        px: 1,
                        borderRadius: 2,
                        backgroundColor: 'background.paper',
                        opacity: 0.95
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        color: "text.secondary",
                        variant: "body2",
                        children: label.text
                    })
                })
            }, label.id))
    });
});
const ConnectorLabels = ({ connectors })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: connectors.filter((connector)=>Boolean(connector.description || connector.startLabel || connector.endLabel || connector.labels && connector.labels.length > 0)).map((connector)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorLabel, {
                connector: connector
            }, connector.id))
    });
const useTextBoxProps = (textBox)=>{
    const fontProps = (0, external_react_namespaceObject.useMemo)(()=>({
            fontSize: UNPROJECTED_TILE_SIZE * (textBox.fontSize ?? TEXTBOX_DEFAULTS.fontSize),
            fontFamily: DEFAULT_FONT_FAMILY,
            fontWeight: TEXTBOX_FONT_WEIGHT
        }), [
        textBox.fontSize
    ]);
    const paddingX = (0, external_react_namespaceObject.useMemo)(()=>UNPROJECTED_TILE_SIZE * TEXTBOX_PADDING, []);
    return {
        paddingX,
        fontProps
    };
};
const TextBox_TextBox = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ textBox })=>{
    const { paddingX, fontProps } = useTextBoxProps(textBox);
    const to = (0, external_react_namespaceObject.useMemo)(()=>CoordsUtils.add(textBox.tile, {
            x: textBox.size.width,
            y: 0
        }), [
        textBox.tile,
        textBox.size.width
    ]);
    const { css } = useIsoProjection({
        from: textBox.tile,
        to,
        orientation: textBox.orientation
    });
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        style: css,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            sx: {
                position: 'absolute',
                top: 0,
                left: 0,
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                height: '100%',
                px: toPx(paddingX)
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                sx: {
                    ...fontProps
                },
                children: textBox.content
            })
        })
    });
});
const TextBoxes = ({ textBoxes })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            ...textBoxes
        ].reverse().map((textBox)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TextBox_TextBox, {
                textBox: textBox
            }, textBox.id))
    });
const useDiagramUtils = ()=>{
    const scene = useScene();
    const rendererEl = useUiStateStore((state)=>state.rendererEl);
    const { size: rendererSize } = useResizeObserver(rendererEl);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const getUnprojectedBounds = (0, external_react_namespaceObject.useCallback)(()=>renderer_getUnprojectedBounds(scene.currentView), [
        scene.currentView
    ]);
    const getVisualBounds = (0, external_react_namespaceObject.useCallback)(()=>renderer_getVisualBounds(scene.currentView), [
        scene.currentView
    ]);
    const getFitToViewParams = (0, external_react_namespaceObject.useCallback)((viewportSize)=>renderer_getFitToViewParams(scene.currentView, viewportSize), [
        scene.currentView
    ]);
    const fitToView = (0, external_react_namespaceObject.useCallback)(async ()=>{
        const { zoom, scroll } = getFitToViewParams(rendererSize);
        uiStateActions.setScroll({
            position: scroll,
            offset: CoordsUtils.zero()
        });
        uiStateActions.setZoom(zoom);
    }, [
        uiStateActions,
        getFitToViewParams,
        rendererSize
    ]);
    return {
        getUnprojectedBounds,
        getVisualBounds,
        fitToView,
        getFitToViewParams
    };
};
const BORDER_WIDTH = 6;
const SizeIndicator = ()=>{
    const { getUnprojectedBounds } = useDiagramUtils();
    const diagramBoundingBox = (0, external_react_namespaceObject.useMemo)(()=>getUnprojectedBounds(), [
        getUnprojectedBounds
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'absolute',
            border: `${BORDER_WIDTH}px solid red`
        },
        style: {
            width: diagramBoundingBox.width,
            height: diagramBoundingBox.height,
            left: diagramBoundingBox.x - BORDER_WIDTH,
            top: diagramBoundingBox.y - BORDER_WIDTH
        }
    });
};
const SceneLayer = /*#__PURE__*/ (0, external_react_namespaceObject.memo)(({ children, order = 0, sx, disableAnimation })=>{
    const [isFirstRender, setIsFirstRender] = (0, external_react_namespaceObject.useState)(true);
    const elementRef = (0, external_react_namespaceObject.useRef)(null);
    const scroll = useUiStateStore((state)=>state.scroll);
    const zoom = useUiStateStore((state)=>state.zoom);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!elementRef.current) return;
        external_gsap_default().to(elementRef.current, {
            duration: disableAnimation || isFirstRender ? 0 : 0.016,
            ease: 'none',
            translateX: scroll.position.x,
            translateY: scroll.position.y,
            scale: zoom
        });
        if (isFirstRender) setIsFirstRender(false);
    }, [
        zoom,
        scroll,
        disableAnimation,
        isFirstRender
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        ref: elementRef,
        sx: {
            position: 'absolute',
            zIndex: order,
            top: '50%',
            left: '50%',
            width: 0,
            height: 0,
            userSelect: 'none',
            ...sx
        },
        children: children
    });
});
const useRectangle = (id)=>{
    const { rectangles } = useScene();
    const rectangle = (0, external_react_namespaceObject.useMemo)(()=>{
        const item = getItemById(rectangles, id);
        return item ? item.value : null;
    }, [
        rectangles,
        id
    ]);
    return rectangle;
};
const strokeWidth = 2;
const TransformAnchor = ({ position, onMouseDown })=>{
    const [isHovered, setIsHovered] = (0, external_react_namespaceObject.useState)(false);
    const theme = (0, material_namespaceObject.useTheme)();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        onMouseOver: ()=>{
            setIsHovered(true);
        },
        onMouseOut: ()=>{
            setIsHovered(false);
        },
        onMouseDown: onMouseDown,
        sx: {
            position: 'absolute',
            transform: getIsoProjectionCss(),
            width: TRANSFORM_ANCHOR_SIZE,
            height: TRANSFORM_ANCHOR_SIZE
        },
        style: {
            left: position.x - TRANSFORM_ANCHOR_SIZE / 2,
            top: position.y - TRANSFORM_ANCHOR_SIZE / 2
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Svg, {
            style: {
                width: TRANSFORM_ANCHOR_SIZE,
                height: TRANSFORM_ANCHOR_SIZE
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("g", {
                transform: `translate(${strokeWidth}, ${strokeWidth})`,
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("rect", {
                    fill: isHovered ? theme.palette.primary.dark : theme.palette.common.white,
                    width: TRANSFORM_ANCHOR_SIZE - 2 * strokeWidth,
                    height: TRANSFORM_ANCHOR_SIZE - 2 * strokeWidth,
                    stroke: TRANSFORM_CONTROLS_COLOR,
                    strokeWidth: strokeWidth,
                    rx: 3
                })
            })
        })
    });
};
const TransformControls_strokeWidth = 2;
const TransformControls = ({ from, to, onAnchorMouseDown })=>{
    const { css, pxSize } = useIsoProjection({
        from,
        to
    });
    const anchors = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!onAnchorMouseDown) return [];
        const corners = getBoundingBox([
            from,
            to
        ]);
        const namedCorners = convertBoundsToNamedAnchors(corners);
        const cornerPositions = Object.entries(namedCorners).map(([key, value], i)=>{
            const position = getTilePosition({
                tile: value,
                origin: outermostCornerPositions[i]
            });
            return {
                position,
                onMouseDown: ()=>{
                    onAnchorMouseDown(key);
                }
            };
        });
        return cornerPositions;
    }, [
        onAnchorMouseDown,
        from,
        to
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Svg, {
                style: {
                    ...css,
                    pointerEvents: 'none'
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("g", {
                    transform: `translate(${TransformControls_strokeWidth}, ${TransformControls_strokeWidth})`,
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("rect", {
                        width: pxSize.width - 2 * TransformControls_strokeWidth,
                        height: pxSize.height - 2 * TransformControls_strokeWidth,
                        fill: "none",
                        stroke: TRANSFORM_CONTROLS_COLOR,
                        strokeDasharray: `${2 * TransformControls_strokeWidth} ${2 * TransformControls_strokeWidth}`,
                        strokeWidth: TransformControls_strokeWidth,
                        strokeLinecap: "round"
                    })
                })
            }),
            anchors.map(({ position, onMouseDown })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TransformAnchor, {
                    position: position,
                    onMouseDown: onMouseDown
                }))
        ]
    });
};
const RectangleTransformControls = ({ id })=>{
    const rectangle = useRectangle(id);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const onAnchorMouseDown = (0, external_react_namespaceObject.useCallback)((key)=>{
        if (!rectangle) return;
        uiStateActions.setMode({
            type: 'RECTANGLE.TRANSFORM',
            id: rectangle.id,
            selectedAnchor: key,
            showCursor: true
        });
    }, [
        rectangle?.id,
        uiStateActions
    ]);
    if (!rectangle) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TransformControls, {
        from: rectangle.from,
        to: rectangle.to,
        onAnchorMouseDown: onAnchorMouseDown
    });
};
const useTextBox = (id)=>{
    const { textBoxes } = useScene();
    const textBox = (0, external_react_namespaceObject.useMemo)(()=>{
        const item = getItemById(textBoxes, id);
        return item ? item.value : null;
    }, [
        textBoxes,
        id
    ]);
    return textBox;
};
const TextBoxTransformControls = ({ id })=>{
    const textBox = useTextBox(id);
    const to = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!textBox) return {
            x: 0,
            y: 0
        };
        return getTextBoxEndTile(textBox, textBox.size);
    }, [
        textBox
    ]);
    if (!textBox) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TransformControls, {
        from: textBox.tile,
        to: to
    });
};
const useViewItem = (id)=>{
    const { items } = useScene();
    const viewItem = (0, external_react_namespaceObject.useMemo)(()=>{
        const item = getItemById(items, id);
        return item ? item.value : null;
    }, [
        items,
        id
    ]);
    return viewItem;
};
const NodeTransformControls = ({ id })=>{
    const node = useViewItem(id);
    if (!node) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TransformControls, {
        from: node.tile,
        to: node.tile
    });
};
const TransformControlsManager = ()=>{
    const itemControls = useUiStateStore((state)=>state.itemControls);
    switch(itemControls?.type){
        case 'ITEM':
            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(NodeTransformControls, {
                id: itemControls.id
            });
        case 'RECTANGLE':
            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(RectangleTransformControls, {
                id: itemControls.id
            });
        case 'TEXTBOX':
            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TextBoxTransformControls, {
                id: itemControls.id
            });
        default:
            return null;
    }
};
const Lasso_Lasso = ()=>{
    const mode = useUiStateStore((state)=>state.mode);
    if ('LASSO' !== mode.type || !mode.selection) return null;
    const { startTile, endTile } = mode.selection;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IsoTileArea, {
        from: startTile,
        to: endTile,
        fill: "rgba(33, 150, 243, 0.15)",
        cornerRadius: 8,
        stroke: {
            color: '#2196f3',
            width: 2,
            dashArray: '8 4'
        }
    });
};
const FreehandLasso_FreehandLasso = ()=>{
    const mode = useUiStateStore((state)=>state.mode);
    const rendererSize = useUiStateStore((state)=>state.rendererEl?.getBoundingClientRect());
    const smoothPath = (0, external_react_namespaceObject.useMemo)(()=>{
        if ('FREEHAND_LASSO' !== mode.type || mode.path.length < 2) return '';
        return createSmoothPath(mode.path);
    }, [
        mode
    ]);
    if ('FREEHAND_LASSO' !== mode.type || mode.path.length < 2) return null;
    const width = rendererSize?.width || 0;
    const height = rendererSize?.height || 0;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("svg", {
        style: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1000
        },
        viewBox: `0 0 ${width} ${height}`,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("path", {
            d: smoothPath,
            fill: "rgba(33, 150, 243, 0.15)",
            stroke: "#2196f3",
            strokeWidth: 2,
            strokeDasharray: "8 4",
            strokeLinejoin: "round",
            strokeLinecap: "round"
        })
    });
};
const Renderer = ({ showGrid, backgroundColor })=>{
    const containerRef = (0, external_react_namespaceObject.useRef)(null);
    const interactionsRef = (0, external_react_namespaceObject.useRef)(null);
    const enableDebugTools = useUiStateStore((state)=>state.enableDebugTools);
    const mode = useUiStateStore((state)=>state.mode);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const { setInteractionsElement } = useInteractionManager();
    const { items, rectangles, connectors, textBoxes } = useScene();
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!containerRef.current || !interactionsRef.current) return;
        setInteractionsElement(interactionsRef.current);
        uiStateActions.setRendererEl(containerRef.current);
    }, [
        setInteractionsElement,
        uiStateActions
    ]);
    const isShowGrid = (0, external_react_namespaceObject.useMemo)(()=>void 0 === showGrid || showGrid, [
        showGrid
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        ref: containerRef,
        sx: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            bgcolor: (theme)=>'transparent' === backgroundColor ? 'transparent' : backgroundColor ?? theme.customVars.customPalette.diagramBg
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Rectangles, {
                    rectangles: rectangles
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Lasso_Lasso, {})
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(FreehandLasso_FreehandLasso, {}),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    top: 0,
                    left: 0
                },
                children: isShowGrid && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Grid, {})
            }),
            mode.showCursor && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Cursor_Cursor, {})
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Connectors, {
                    connectors: connectors
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TextBoxes, {
                    textBoxes: textBoxes
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorLabels, {
                    connectors: connectors
                })
            }),
            enableDebugTools && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SizeIndicator, {})
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                ref: interactionsRef,
                sx: {
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '100%',
                    height: '100%'
                }
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Nodes, {
                    nodes: items
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TransformControlsManager, {})
            })
        ]
    });
};
const UiElement = ({ children, sx, style })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Card, {
        sx: {
            borderRadius: 2,
            boxShadow: 1,
            borderColor: 'grey.400',
            p: 0,
            ...sx
        },
        style: style,
        children: children
    });
const DragAndDrop = ({ iconId, tile })=>{
    const { iconComponent } = useIcon(iconId);
    const tilePosition = (0, external_react_namespaceObject.useMemo)(()=>getTilePosition({
            tile,
            origin: 'BOTTOM'
        }), [
        tile
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'absolute'
        },
        style: {
            left: tilePosition.x,
            top: tilePosition.y
        },
        children: iconComponent
    });
};
const ControlsContainer = ({ header, children })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        onMouseDown: (e)=>e.stopPropagation(),
        onContextMenu: (e)=>e.stopPropagation(),
        sx: {
            position: 'relative',
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            pb: 2
        },
        children: [
            header && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    width: '100%',
                    zIndex: 1,
                    position: 'sticky',
                    bgcolor: 'background.paper',
                    top: 0
                },
                children: [
                    header,
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {})
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    width: '100%',
                    flexGrow: 1
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                    sx: {
                        width: '100%'
                    },
                    children: children
                })
            })
        ]
    });
const Section = ({ children, sx, title })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            pt: 3,
            px: 3,
            ...sx
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
            children: [
                title && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    textTransform: "uppercase",
                    pb: 1,
                    children: title
                }),
                children
            ]
        })
    });
const Searchbox = ({ value, onChange })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
        fullWidth: true,
        placeholder: "Search icons",
        value: value,
        onChange: (e)=>onChange(e.target.value),
        InputProps: {
            startAdornment: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.InputAdornment, {
                position: "start",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Search, {})
            })
        }
    });
const useIconFiltering = ()=>{
    const [filter, setFilter] = (0, external_react_namespaceObject.useState)('');
    const icons = useModelStore((state)=>state.icons);
    const filteredIcons = (0, external_react_namespaceObject.useMemo)(()=>{
        if ('' === filter) return null;
        const escapedFilter = filter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escapedFilter, 'gi');
        return icons.filter((icon)=>{
            if (!filter) return true;
            return regex.test(icon.name);
        });
    }, [
        icons,
        filter
    ]);
    return {
        setFilter,
        filter,
        filteredIcons
    };
};
const useIconCategories = ()=>{
    const icons = useModelStore((state)=>state.icons);
    const iconCategoriesState = useUiStateStore((state)=>state.iconCategoriesState);
    const iconCategories = (0, external_react_namespaceObject.useMemo)(()=>iconCategoriesState.map((collection)=>({
                ...collection,
                icons: icons.filter((icon)=>icon.collection === collection.id)
            })), [
        icons,
        iconCategoriesState
    ]);
    return {
        iconCategories
    };
};
const Box_namespaceObject = require("@mui/material/Box");
var Box_default = /*#__PURE__*/ __webpack_require__.n(Box_namespaceObject);
const Stack_namespaceObject = require("@mui/material/Stack");
var Stack_default = /*#__PURE__*/ __webpack_require__.n(Stack_namespaceObject);
const SIZE = 50;
const Icon_Icon = ({ icon, onClick, onMouseDown, onDoubleClick })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
        variant: "text",
        onClick: onClick,
        onMouseDown: onMouseDown,
        onDoubleClick: onDoubleClick,
        sx: {
            userSelect: 'none'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Stack_default(), {
            sx: {
                overflow: 'hidden',
                justifyContent: 'flex-start',
                width: SIZE
            },
            spacing: 1,
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Box_default(), {
                    sx: {
                        position: 'relative',
                        width: SIZE,
                        height: SIZE,
                        overflow: 'hidden'
                    },
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Box_default(), {
                            component: "img",
                            draggable: false,
                            src: icon.url,
                            alt: `Icon ${icon.name}`,
                            sx: {
                                width: SIZE,
                                height: SIZE
                            }
                        }),
                        false === icon.isIsometric && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Box_default(), {
                            sx: {
                                position: 'absolute',
                                bottom: 2,
                                right: 2,
                                padding: '1px 4px',
                                borderRadius: '4px',
                                backgroundColor: '#eeeb',
                                color: '#000'
                            },
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                variant: "body2",
                                children: "flat"
                            })
                        })
                    ]
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    textOverflow: "ellipsis",
                    children: icon.name
                })
            ]
        })
    });
const IconGrid = ({ icons, onMouseDown, onClick, onDoubleClick, hoveredIndex, onHover })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Grid, {
        container: true,
        children: icons.map((icon, index)=>{
            const isHovered = hoveredIndex === index;
            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Grid, {
                item: true,
                xs: 3,
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                    sx: {
                        backgroundColor: isHovered ? 'action.hover' : 'transparent',
                        borderRadius: 1,
                        transition: 'background-color 0.2s'
                    },
                    onMouseEnter: ()=>onHover?.(index),
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Icon_Icon, {
                        icon: icon,
                        onClick: ()=>{
                            onClick?.(icon);
                        },
                        onMouseDown: ()=>{
                            onMouseDown?.(icon);
                        },
                        onDoubleClick: ()=>{
                            onDoubleClick?.(icon);
                        }
                    })
                })
            }, icon.id);
        })
    });
const IconCollection = ({ id, icons, onClick, onMouseDown, isExpanded: _isExpanded })=>{
    const [isExpanded, setIsExpanded] = (0, external_react_namespaceObject.useState)(_isExpanded);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Section, {
        sx: {
            py: 0
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                variant: "text",
                fullWidth: true,
                onClick: ()=>setIsExpanded(!isExpanded),
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                    sx: {
                        width: '100%'
                    },
                    direction: "row",
                    spacing: 2,
                    justifyContent: "space-between",
                    alignItems: "center",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                            variant: "body2",
                            color: "text.secondary",
                            textTransform: "uppercase",
                            fontWeight: 600,
                            children: id
                        }),
                        isExpanded ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ExpandLess, {
                            color: "action"
                        }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ExpandMore, {
                            color: "action"
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
            isExpanded && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconGrid, {
                icons: icons,
                onMouseDown: onMouseDown,
                onClick: onClick
            })
        ]
    });
};
const Icons = ({ iconCategories, onClick, onMouseDown })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Grid, {
        container: true,
        spacing: 1,
        sx: {
            py: 2
        },
        children: iconCategories.map((cat)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Grid, {
                item: true,
                xs: 12,
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconCollection, {
                    ...cat,
                    onClick: onClick,
                    onMouseDown: onMouseDown
                })
            }, `icon-collection-${cat.id ?? 'uncategorised'}`))
    });
const isPlainObject = (value)=>'object' == typeof value && null !== value && !Array.isArray(value);
const isModelShaped = (value)=>{
    if (!isPlainObject(value)) return false;
    const arrayKeys = [
        'items',
        'views',
        'icons',
        'colors'
    ];
    for (const key of arrayKeys)if (void 0 !== value[key] && !Array.isArray(value[key])) return false;
    if (!Array.isArray(value.items) || !Array.isArray(value.views)) return false;
    const allObjects = (arr)=>arr.every((entry)=>isPlainObject(entry));
    if (!allObjects(value.items) || !allObjects(value.views)) return false;
    if (Array.isArray(value.icons) && !allObjects(value.icons)) return false;
    if (Array.isArray(value.colors) && !allObjects(value.colors)) return false;
    return true;
};
const SVG_NS = 'http://www.w3.org/2000/svg';
const FORBIDDEN_ELEMENTS = new Set([
    "script",
    'style',
    'foreignobject',
    'iframe',
    'embed',
    'object',
    'link',
    'meta',
    'base',
    'handler',
    'listener',
    'set',
    'animate',
    'animatetransform',
    'animatemotion'
]);
const URL_ATTRIBUTES = new Set([
    'href',
    'src',
    'from',
    'to',
    'values'
]);
const DANGEROUS_STYLE_RE = /url\s*\(|expression\s*\(|@import|\\/i;
const isSafeSvgInternalUrl = (value)=>{
    const trimmed = value.trim().toLowerCase();
    if (trimmed.startsWith('#')) return true;
    if (trimmed.startsWith('data:image/')) return !trimmed.includes('svg');
    return false;
};
const getLocalName = (name, localName)=>{
    if (localName) return localName.toLowerCase();
    const idx = name.indexOf(':');
    return (idx >= 0 ? name.slice(idx + 1) : name).toLowerCase();
};
const sanitizeElementAttributes = (el)=>{
    for (const attr of Array.from(el.attributes)){
        const local = getLocalName(attr.name, attr.localName);
        const full = attr.name.toLowerCase();
        if (local.startsWith('on') || full.startsWith('on')) {
            el.removeAttribute(attr.name);
            continue;
        }
        if (URL_ATTRIBUTES.has(local) && !isSafeSvgInternalUrl(attr.value)) {
            el.removeAttribute(attr.name);
            continue;
        }
        if ('style' === local && DANGEROUS_STYLE_RE.test(attr.value)) el.removeAttribute(attr.name);
    }
};
const sanitizeSvg = (svgText)=>{
    if ("u" < typeof DOMParser) return null;
    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    if (doc.getElementsByTagName('parsererror').length > 0) return null;
    const root = doc.documentElement;
    if (!root || 'svg' !== getLocalName(root.nodeName, root.localName)) return null;
    if (root.namespaceURI && root.namespaceURI !== SVG_NS) return null;
    const walk = (node)=>{
        for (const child of Array.from(node.children)){
            const tag = getLocalName(child.nodeName, child.localName);
            if (child.namespaceURI && child.namespaceURI !== SVG_NS) {
                child.remove();
                continue;
            }
            if (FORBIDDEN_ELEMENTS.has(tag)) {
                child.remove();
                continue;
            }
            sanitizeElementAttributes(child);
            walk(child);
        }
    };
    sanitizeElementAttributes(root);
    walk(root);
    return new XMLSerializer().serializeToString(root);
};
const svgToDataUrl = (svgText)=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
const SAFE_RASTER_DATA_URL_RE = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i;
const SVG_DATA_URL_RE = /^data:image\/svg\+xml([^,]*),([\s\S]*)$/i;
const sanitizeIconUrl = (rawUrl)=>{
    if ('string' != typeof rawUrl) return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
    if (SAFE_RASTER_DATA_URL_RE.test(trimmed)) return trimmed;
    const svgMatch = SVG_DATA_URL_RE.exec(trimmed);
    if (svgMatch) {
        const meta = svgMatch[1].toLowerCase();
        const body = svgMatch[2];
        try {
            const decoded = meta.includes(';base64') ? 'function' == typeof atob ? atob(body.replace(/\s+/g, '')) : Buffer.from(body.replace(/\s+/g, ''), 'base64').toString('utf8') : decodeURIComponent(body);
            const cleaned = sanitizeSvg(decoded);
            return cleaned ? svgToDataUrl(cleaned) : '';
        } catch  {
            return '';
        }
    }
    try {
        const parsed = new URL(trimmed);
        if ('https:' === parsed.protocol) return parsed.toString();
    } catch  {}
    return '';
};
const parseModelFile = (raw)=>{
    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (err) {
        return {
            ok: false,
            reason: 'malformed-json',
            detail: err instanceof Error ? err.message : 'Could not parse JSON'
        };
    }
    if (!isModelShaped(parsed)) return {
        ok: false,
        reason: 'not-a-model',
        detail: 'The file does not look like a FossFLOW diagram (missing or invalid "items"/"views").'
    };
    const model = parsed;
    if (Array.isArray(model.icons)) model.icons = model.icons.map((icon)=>({
            ...icon,
            url: sanitizeIconUrl(icon.url)
        }));
    return {
        ok: true,
        value: model
    };
};
const IconSelectionControls = ()=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const mode = useUiStateStore((state)=>state.mode);
    const iconCategoriesState = useUiStateStore((state)=>state.iconCategoriesState);
    const modelActions = useModelStore((state)=>state.actions);
    const currentIcons = useModelStore((state)=>state.icons);
    const { setFilter, filteredIcons, filter } = useIconFiltering();
    const { iconCategories } = useIconCategories();
    const fileInputRef = (0, external_react_namespaceObject.useRef)(null);
    const [treatAsIsometric, setTreatAsIsometric] = (0, external_react_namespaceObject.useState)(true);
    const [iconScale, setIconScale] = (0, external_react_namespaceObject.useState)(100);
    const [showAlert, setShowAlert] = (0, external_react_namespaceObject.useState)(()=>'false' !== localStorage.getItem('fossflow-show-drag-hint'));
    const onMouseDown = (0, external_react_namespaceObject.useCallback)((icon)=>{
        if ('PLACE_ICON' !== mode.type) return;
        uiStateActions.setMode({
            type: 'PLACE_ICON',
            showCursor: true,
            id: icon.id
        });
    }, [
        mode,
        uiStateActions
    ]);
    const handleImportClick = (0, external_react_namespaceObject.useCallback)(()=>{
        fileInputRef.current?.click();
    }, []);
    const dismissAlert = (0, external_react_namespaceObject.useCallback)(()=>{
        setShowAlert(false);
        localStorage.setItem('fossflow-show-drag-hint', 'false');
    }, []);
    const handleFileSelect = (0, external_react_namespaceObject.useCallback)(async (event)=>{
        const files = event.target.files;
        if (!files || 0 === files.length) return;
        const newIcons = [];
        const existingNames = new Set(currentIcons.map((icon)=>icon.name.toLowerCase()));
        for(let i = 0; i < files.length; i++){
            const file = files[i];
            if (!file.type.startsWith('image/')) {
                console.warn(`Skipping non-image file: ${file.name}`);
                continue;
            }
            let baseName = file.name.replace(/\.[^/.]+$/, '');
            let finalName = baseName;
            let counter = 1;
            while(existingNames.has(finalName.toLowerCase())){
                finalName = `${baseName}_${counter}`;
                counter++;
            }
            existingNames.add(finalName.toLowerCase());
            if ('image/svg+xml' === file.type || file.name.toLowerCase().endsWith('.svg')) {
                const sanitized = sanitizeSvg(await file.text());
                if (!sanitized) {
                    console.warn(`Skipping unreadable or unsafe SVG: ${file.name}`);
                    continue;
                }
                newIcons.push({
                    id: generateId(),
                    name: finalName,
                    url: svgToDataUrl(sanitized),
                    collection: 'imported',
                    isIsometric: treatAsIsometric
                });
                continue;
            }
            const dataUrl = await new Promise((resolve, reject)=>{
                const reader = new FileReader();
                reader.onload = async (e)=>{
                    const originalDataUrl = e.target?.result;
                    const img = new Image();
                    img.onload = ()=>{
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        if (!ctx) return void resolve(originalDataUrl);
                        const TARGET_SIZE = 128;
                        const basScale = Math.min(TARGET_SIZE / img.width, TARGET_SIZE / img.height);
                        const finalScale = iconScale / 100 * basScale;
                        const scaledWidth = img.width * finalScale;
                        const scaledHeight = img.height * finalScale;
                        canvas.width = TARGET_SIZE;
                        canvas.height = TARGET_SIZE;
                        ctx.clearRect(0, 0, TARGET_SIZE, TARGET_SIZE);
                        const x = (TARGET_SIZE - scaledWidth) / 2;
                        const y = (TARGET_SIZE - scaledHeight) / 2;
                        ctx.imageSmoothingEnabled = true;
                        ctx.imageSmoothingQuality = 'high';
                        ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
                        resolve(canvas.toDataURL('image/png'));
                    };
                    img.onerror = ()=>reject(new Error('Failed to load image'));
                    img.src = originalDataUrl;
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
            newIcons.push({
                id: generateId(),
                name: finalName,
                url: dataUrl,
                collection: 'imported',
                isIsometric: treatAsIsometric
            });
        }
        if (newIcons.length > 0) {
            const updatedIcons = [
                ...currentIcons,
                ...newIcons
            ];
            modelActions.set({
                icons: updatedIcons
            });
            const hasImported = iconCategoriesState.some((cat)=>'imported' === cat.id);
            if (!hasImported) uiStateActions.setIconCategoriesState([
                ...iconCategoriesState,
                {
                    id: 'imported',
                    isExpanded: true
                }
            ]);
        }
        event.target.value = '';
    }, [
        currentIcons,
        modelActions,
        iconCategoriesState,
        uiStateActions,
        treatAsIsometric,
        iconScale
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(ControlsContainer, {
        header: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Section, {
            sx: {
                top: 0,
                pt: 6,
                pb: 3,
                position: 'relative',
                paddingTop: '32px'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    "aria-label": "Close",
                    onClick: ()=>uiStateActions.setItemControls(null),
                    sx: {
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        zIndex: 2,
                        padding: 0,
                        background: 'none'
                    },
                    size: "small",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Stack, {
                    spacing: 2,
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            marginTop: '8px'
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Searchbox, {
                            value: filter,
                            onChange: setFilter
                        })
                    })
                })
            ]
        }),
        children: [
            filteredIcons && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconGrid, {
                    icons: filteredIcons,
                    onMouseDown: onMouseDown
                })
            }),
            !filteredIcons && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Icons, {
                iconCategories: iconCategories,
                onMouseDown: onMouseDown
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Section, {
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        sx: {
                            border: '1px solid #e0e0e0',
                            borderRadius: 1,
                            p: 1.5,
                            backgroundColor: '#f5f5f5'
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                variant: "outlined",
                                startIcon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.FileUpload, {}),
                                onClick: handleImportClick,
                                fullWidth: true,
                                children: "Import Icons"
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                    checked: treatAsIsometric,
                                    onChange: (e)=>setTreatAsIsometric(e.target.checked),
                                    size: "small"
                                }),
                                label: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "body2",
                                    children: "Treat as isometric (3D view)"
                                }),
                                sx: {
                                    mt: 1,
                                    ml: 0
                                }
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                variant: "caption",
                                color: "text.secondary",
                                sx: {
                                    display: 'block',
                                    mt: 0.5
                                },
                                children: "Uncheck for flat icons (logos, UI elements)"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "image/*",
                        multiple: true,
                        style: {
                            display: 'none'
                        },
                        onChange: handleFileSelect
                    }),
                    showAlert && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Alert, {
                        severity: "info",
                        onClose: dismissAlert,
                        sx: {
                            cursor: 'pointer',
                            mt: 1
                        },
                        children: "You can drag and drop any item below onto the canvas."
                    })
                ]
            })
        ]
    });
};
const DeleteButton = ({ onClick })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
        color: "error",
        size: "small",
        variant: "outlined",
        startIcon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.DeleteOutlined, {
            color: "error"
        }),
        onClick: onClick,
        children: "Delete"
    });
const NodeSettings = ({ node, onModelItemUpdated, onViewItemUpdated, onDeleted })=>{
    const modelItem = useModelItem(node.id);
    const modelActions = useModelStore((state)=>state.actions);
    const icons = useModelStore((state)=>state.icons);
    const currentIcon = icons.find((icon)=>icon.id === modelItem?.icon);
    const [localScale, setLocalScale] = (0, external_react_namespaceObject.useState)(currentIcon?.scale || 1);
    const debounceRef = (0, external_react_namespaceObject.useRef)(void 0);
    (0, external_react_namespaceObject.useEffect)(()=>{
        setLocalScale(currentIcon?.scale || 1);
    }, [
        currentIcon?.scale
    ]);
    const updateIconScale = (0, external_react_namespaceObject.useCallback)((scale)=>{
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(()=>{
            const updatedIcons = icons.map((icon)=>icon.id === modelItem?.icon ? {
                    ...icon,
                    scale
                } : icon);
            modelActions.set({
                icons: updatedIcons
            });
        }, 100);
    }, [
        icons,
        modelItem?.icon,
        modelActions
    ]);
    const handleScaleChange = (0, external_react_namespaceObject.useCallback)((e, newScale)=>{
        const scale = newScale;
        setLocalScale(scale);
        updateIconScale(scale);
    }, [
        updateIconScale
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>()=>{
            if (debounceRef.current) clearTimeout(debounceRef.current);
        }, []);
    if (!modelItem) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                title: "Name",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                    value: modelItem.name,
                    onChange: (e)=>{
                        const text = e.target.value;
                        if (modelItem.name !== text) onModelItemUpdated({
                            name: text
                        });
                    }
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                title: "Description",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(RichTextEditor, {
                    value: modelItem.description,
                    onChange: (text)=>{
                        if (modelItem.description !== text) onModelItemUpdated({
                            description: text
                        });
                    }
                })
            }),
            modelItem.name && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                title: "Label height",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                    marks: true,
                    step: 20,
                    min: 60,
                    max: 280,
                    value: node.labelHeight,
                    onChange: (e, newHeight)=>{
                        const labelHeight = newHeight;
                        onViewItemUpdated({
                            labelHeight
                        });
                    }
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                title: "Icon size",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                    marks: true,
                    step: 0.1,
                    min: 0.3,
                    max: 2.5,
                    value: localScale,
                    onChange: handleScaleChange
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DeleteButton, {
                        onClick: onDeleted
                    })
                })
            })
        ]
    });
};
const RECENT_ICONS_KEY = 'fossflow-recent-icons';
const MAX_RECENT_ICONS = 12;
const getRecentIcons = ()=>{
    try {
        const stored = localStorage.getItem(RECENT_ICONS_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch  {
        return [];
    }
};
const addToRecentIcons = (iconId)=>{
    const recent = getRecentIcons();
    const filtered = recent.filter((id)=>id !== iconId);
    const updated = [
        iconId,
        ...filtered
    ].slice(0, MAX_RECENT_ICONS);
    localStorage.setItem(RECENT_ICONS_KEY, JSON.stringify(updated));
};
const escapeRegex = (str)=>str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const QuickIconSelector = ({ onIconSelected, onClose, currentIconId })=>{
    const [searchTerm, setSearchTerm] = (0, external_react_namespaceObject.useState)('');
    const [hoveredIndex, setHoveredIndex] = (0, external_react_namespaceObject.useState)(0);
    const searchInputRef = (0, external_react_namespaceObject.useRef)(null);
    const icons = useModelStore((state)=>state.icons);
    const { iconCategories } = useIconCategories();
    const recentIconIds = (0, external_react_namespaceObject.useMemo)(()=>getRecentIcons(), []);
    const recentIcons = (0, external_react_namespaceObject.useMemo)(()=>recentIconIds.map((id)=>icons.find((icon)=>icon.id === id)).filter(Boolean), [
        recentIconIds,
        icons
    ]);
    const filteredIcons = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!searchTerm) return null;
        try {
            const escapedSearch = escapeRegex(searchTerm);
            const regex = new RegExp(escapedSearch, 'gi');
            return icons.filter((icon)=>regex.test(icon.name));
        } catch (e) {
            const lowerSearch = searchTerm.toLowerCase();
            return icons.filter((icon)=>icon.name.toLowerCase().includes(lowerSearch));
        }
    }, [
        searchTerm,
        icons
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        searchInputRef.current?.focus();
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const handleKeyDown = (e)=>{
            if (!filteredIcons || 0 === filteredIcons.length) return;
            const itemsPerRow = 4;
            const totalItems = filteredIcons.length;
            switch(e.key){
                case 'ArrowDown':
                    e.preventDefault();
                    setHoveredIndex((prev)=>Math.min(prev + itemsPerRow, totalItems - 1));
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setHoveredIndex((prev)=>Math.max(prev - itemsPerRow, 0));
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    setHoveredIndex((prev)=>prev > 0 ? prev - 1 : prev);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    setHoveredIndex((prev)=>prev < totalItems - 1 ? prev + 1 : prev);
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (filteredIcons[hoveredIndex]) handleIconSelect(filteredIcons[hoveredIndex]);
                    break;
                case 'Escape':
                    e.preventDefault();
                    onClose?.();
                    break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return ()=>window.removeEventListener('keydown', handleKeyDown);
    }, [
        filteredIcons,
        hoveredIndex,
        onClose
    ]);
    const handleIconSelect = (0, external_react_namespaceObject.useCallback)((icon)=>{
        addToRecentIcons(icon.id);
        onIconSelected(icon);
    }, [
        onIconSelected
    ]);
    const handleIconDoubleClick = (0, external_react_namespaceObject.useCallback)((icon)=>{
        handleIconSelect(icon);
        onClose?.();
    }, [
        handleIconSelect,
        onClose
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                sx: {
                    py: 2
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                    spacing: 2,
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                            ref: searchInputRef,
                            fullWidth: true,
                            placeholder: "Search icons (press Enter to select)",
                            value: searchTerm,
                            onChange: (e)=>{
                                setSearchTerm(e.target.value);
                                setHoveredIndex(0);
                            },
                            InputProps: {
                                startAdornment: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.InputAdornment, {
                                    position: "start",
                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Search, {})
                                })
                            },
                            size: "small",
                            autoFocus: true
                        }),
                        !searchTerm && recentIcons.length > 0 && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "caption",
                                    color: "text.secondary",
                                    children: "RECENTLY USED"
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconGrid, {
                                    icons: recentIcons,
                                    onClick: handleIconSelect,
                                    onDoubleClick: handleIconDoubleClick
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {})
                            ]
                        })
                    ]
                })
            }),
            searchTerm && filteredIcons && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                        sx: {
                            py: 1
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                            variant: "caption",
                            color: "text.secondary",
                            children: [
                                "SEARCH RESULTS (",
                                filteredIcons.length,
                                " icons)"
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            maxHeight: 400,
                            overflowY: 'auto'
                        },
                        children: filteredIcons.length > 0 ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconGrid, {
                                icons: filteredIcons,
                                onClick: handleIconSelect,
                                onDoubleClick: handleIconDoubleClick,
                                hoveredIndex: hoveredIndex,
                                onHover: setHoveredIndex
                            })
                        }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Alert, {
                                severity: "info",
                                children: [
                                    'No icons found matching "',
                                    searchTerm,
                                    '"'
                                ]
                            })
                        })
                    })
                ]
            }),
            !searchTerm && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    maxHeight: 400,
                    overflowY: 'auto'
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Icons, {
                    iconCategories: iconCategories,
                    onClick: handleIconSelect,
                    onMouseDown: ()=>{}
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                sx: {
                    py: 1
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "caption",
                    color: "text.secondary",
                    children: searchTerm ? 'Use arrow keys to navigate • Enter to select • Double-click to select and close' : 'Type to search • Click category to expand • Double-click to select and close'
                })
            })
        ]
    });
};
const NodeControls = ({ id })=>{
    const [mode, setMode] = (0, external_react_namespaceObject.useState)('SETTINGS');
    const { updateModelItem, updateViewItem, deleteViewItem } = useScene();
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const viewItem = useViewItem(id);
    const modelItem = useModelItem(id);
    const { iconCategories } = useIconCategories();
    const { icon } = useIcon(modelItem?.icon || '');
    const onSwitchMode = (0, external_react_namespaceObject.useCallback)((newMode)=>{
        setMode(newMode);
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const handleQuickIconChange = ()=>{
            setMode('CHANGE_ICON');
        };
        window.addEventListener('quickIconChange', handleQuickIconChange);
        return ()=>{
            window.removeEventListener('quickIconChange', handleQuickIconChange);
        };
    }, []);
    if (!viewItem || !modelItem) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(ControlsContainer, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    bgcolor: (theme)=>theme.customVars.customPalette.diagramBg,
                    position: 'relative'
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                        "aria-label": "Close",
                        onClick: ()=>uiStateActions.setItemControls(null),
                        sx: {
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            zIndex: 2
                        },
                        size: "small",
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                        sx: {
                            py: 2
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                            direction: "row",
                            spacing: 2,
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                    component: "img",
                                    src: icon.url,
                                    sx: {
                                        width: 70,
                                        height: 70
                                    }
                                }),
                                'SETTINGS' === mode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                    endIcon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ChevronRight, {}),
                                    onClick: ()=>{
                                        onSwitchMode('CHANGE_ICON');
                                    },
                                    variant: "text",
                                    children: "Update icon"
                                }),
                                'CHANGE_ICON' === mode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                    startIcon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ChevronLeft, {}),
                                    onClick: ()=>{
                                        onSwitchMode('SETTINGS');
                                    },
                                    variant: "text",
                                    children: "Settings"
                                })
                            ]
                        })
                    })
                ]
            }),
            'SETTINGS' === mode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(NodeSettings, {
                node: viewItem,
                onModelItemUpdated: (updates)=>{
                    updateModelItem(viewItem.id, updates);
                },
                onViewItemUpdated: (updates)=>{
                    updateViewItem(viewItem.id, updates);
                },
                onDeleted: ()=>{
                    uiStateActions.setItemControls(null);
                    deleteViewItem(viewItem.id);
                }
            }, viewItem.id),
            'CHANGE_ICON' === mode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(QuickIconSelector, {
                currentIconId: modelItem.icon,
                onIconSelected: (_icon)=>{
                    updateModelItem(viewItem.id, {
                        icon: _icon.id
                    });
                },
                onClose: ()=>{
                    onSwitchMode('SETTINGS');
                }
            })
        ]
    });
};
const external_zod_namespaceObject = require("zod");
const common_coords = external_zod_namespaceObject.z.object({
    x: external_zod_namespaceObject.z.number(),
    y: external_zod_namespaceObject.z.number()
});
const common_id = external_zod_namespaceObject.z.string();
external_zod_namespaceObject.z.string();
const constrainedStrings = {
    name: external_zod_namespaceObject.z.string().max(100),
    description: external_zod_namespaceObject.z.string().max(1000)
};
const connectorStyleOptions = [
    'SOLID',
    'DOTTED',
    'DASHED'
];
const connectorLineTypeOptions = [
    'SINGLE',
    'DOUBLE',
    'DOUBLE_WITH_CIRCLE'
];
const connectorLabelSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    text: constrainedStrings.description,
    position: external_zod_namespaceObject.z.number().min(0).max(100),
    height: external_zod_namespaceObject.z.number().optional(),
    line: external_zod_namespaceObject.z["enum"]([
        '1',
        '2'
    ]).optional(),
    showLine: external_zod_namespaceObject.z.boolean().optional()
});
const anchorSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    ref: external_zod_namespaceObject.z.object({
        item: common_id,
        anchor: common_id,
        tile: common_coords
    }).partial()
});
const connectorSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    description: constrainedStrings.description.optional(),
    startLabel: constrainedStrings.description.optional(),
    endLabel: constrainedStrings.description.optional(),
    startLabelHeight: external_zod_namespaceObject.z.number().optional(),
    centerLabelHeight: external_zod_namespaceObject.z.number().optional(),
    endLabelHeight: external_zod_namespaceObject.z.number().optional(),
    labels: external_zod_namespaceObject.z.array(connectorLabelSchema).max(256).optional(),
    color: common_id.optional(),
    customColor: external_zod_namespaceObject.z.string().optional(),
    width: external_zod_namespaceObject.z.number().optional(),
    style: external_zod_namespaceObject.z["enum"](connectorStyleOptions).optional(),
    lineType: external_zod_namespaceObject.z["enum"](connectorLineTypeOptions).optional(),
    showArrow: external_zod_namespaceObject.z.boolean().optional(),
    anchors: external_zod_namespaceObject.z.array(anchorSchema)
});
const ColorSwatch = ({ hex, onClick, isActive })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
        onClick: onClick,
        variant: "text",
        size: "small",
        sx: {
            width: 40,
            height: 40,
            minWidth: 'auto'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    border: '1px solid',
                    borderColor: 'grey.600',
                    bgcolor: hex,
                    width: 28,
                    height: 28,
                    trasformOrigin: 'center',
                    transform: `scale(${isActive ? 1.25 : 1})`,
                    borderRadius: '100%'
                }
            })
        })
    });
const ColorSelector = ({ onChange, activeColor })=>{
    const { colors } = useScene();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        children: colors.map((color)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorSwatch, {
                hex: color.value,
                onClick: ()=>onChange(color.id),
                isActive: activeColor === color.id
            }, color.id))
    });
};
const external_mui_color_input_namespaceObject = require("mui-color-input");
const ColorButtonElement = ({ bgColor, onClick })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorSwatch, {
        hex: bgColor,
        onClick: onClick
    });
const ColorPicker = ({ value, onChange })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(external_mui_color_input_namespaceObject.MuiColorInput, {
        size: "small",
        variant: "standard",
        format: "hex",
        value: value,
        onChange: onChange,
        InputProps: {
            disableUnderline: true,
            type: 'hidden'
        },
        Adornment: ColorButtonElement
    });
const CustomColorInput = ({ value, onChange })=>{
    const [localValue, setLocalValue] = (0, external_react_namespaceObject.useState)(value);
    (0, external_react_namespaceObject.useEffect)(()=>{
        setLocalValue(value);
    }, [
        value
    ]);
    const handleEyeDropper = async ()=>{
        if (!window.EyeDropper) return;
        const eyeDropper = new window.EyeDropper();
        try {
            const result = await eyeDropper.open();
            onChange(result.sRGBHex);
        } catch (e) {}
    };
    const handleTextChange = (e)=>{
        const newValue = e.target.value;
        setLocalValue(newValue);
        if (/^#[0-9A-F]{6}$/i.test(newValue)) onChange(newValue);
    };
    const handleBlur = ()=>{
        if (!/^#[0-9A-F]{6}$/i.test(localValue)) setLocalValue(value);
    };
    const hasEyeDropper = "u" > typeof window && !!window.EyeDropper;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            display: 'flex',
            alignItems: 'center',
            gap: 1
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorPicker, {
                value: value,
                onChange: onChange
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                value: localValue,
                onChange: handleTextChange,
                onBlur: handleBlur,
                variant: "standard",
                size: "small",
                InputProps: {
                    disableUnderline: true,
                    sx: {
                        fontSize: '0.875rem',
                        color: 'text.secondary',
                        width: '80px'
                    }
                }
            }),
            hasEyeDropper && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tooltip, {
                title: "Pick color from screen",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    onClick: handleEyeDropper,
                    size: "small",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Colorize, {
                        fontSize: "small"
                    })
                })
            })
        ]
    });
};
const ConnectorControls = ({ id })=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const connector = useConnector(id);
    const { updateConnector, deleteConnector } = useScene();
    const [useCustomColor, setUseCustomColor] = (0, external_react_namespaceObject.useState)(!!connector?.customColor);
    const labels = (0, external_react_namespaceObject.useMemo)(()=>{
        if (!connector) return [];
        return getConnectorLabels(connector);
    }, [
        connector
    ]);
    if (!connector) return null;
    const isDoubleLineType = 'DOUBLE' === connector.lineType || 'DOUBLE_WITH_CIRCLE' === connector.lineType;
    const handleAddLabel = ()=>{
        if (labels.length >= 256) return;
        const newLabel = {
            id: generateId(),
            text: '',
            position: 50,
            height: 0,
            line: '1'
        };
        const updatedLabels = [
            ...labels,
            newLabel
        ];
        updateConnector(connector.id, {
            labels: updatedLabels,
            description: void 0,
            startLabel: void 0,
            endLabel: void 0,
            startLabelHeight: void 0,
            centerLabelHeight: void 0,
            endLabelHeight: void 0
        });
    };
    const handleUpdateLabel = (labelId, updates)=>{
        const updatedLabels = labels.map((label)=>label.id === labelId ? {
                ...label,
                ...updates
            } : label);
        updateConnector(connector.id, {
            labels: updatedLabels,
            description: void 0,
            startLabel: void 0,
            endLabel: void 0,
            startLabelHeight: void 0,
            centerLabelHeight: void 0,
            endLabelHeight: void 0
        });
    };
    const handleDeleteLabel = (labelId)=>{
        const updatedLabels = labels.filter((label)=>label.id !== labelId);
        updateConnector(connector.id, {
            labels: updatedLabels,
            description: void 0,
            startLabel: void 0,
            endLabel: void 0,
            startLabelHeight: void 0,
            centerLabelHeight: void 0,
            endLabelHeight: void 0
        });
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ControlsContainer, {
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
            sx: {
                position: 'relative',
                paddingTop: '24px',
                paddingBottom: '24px'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    "aria-label": "Close",
                    onClick: ()=>uiStateActions.setItemControls(null),
                    sx: {
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 2
                    },
                    size: "small",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Labels",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        sx: {
                            mb: 2
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                sx: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mb: 2
                                },
                                children: [
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                        variant: "body2",
                                        color: "text.secondary",
                                        children: [
                                            labels.length,
                                            " / 256 labels"
                                        ]
                                    }),
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                        startIcon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Add, {}),
                                        onClick: handleAddLabel,
                                        disabled: labels.length >= 256,
                                        size: "small",
                                        variant: "outlined",
                                        children: "Add Label"
                                    })
                                ]
                            }),
                            0 === labels.length && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                variant: "body2",
                                color: "text.secondary",
                                sx: {
                                    textAlign: 'center',
                                    py: 2
                                },
                                children: 'No labels. Click "Add Label" to create one.'
                            }),
                            labels.map((label, index)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
                                    variant: "outlined",
                                    sx: {
                                        p: 2,
                                        mb: 2
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                            sx: {
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                mb: 1
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                                    variant: "caption",
                                                    color: "text.secondary",
                                                    children: [
                                                        "Label ",
                                                        index + 1
                                                    ]
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                                                    size: "small",
                                                    onClick: ()=>handleDeleteLabel(label.id),
                                                    color: "error",
                                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Delete, {
                                                        fontSize: "small"
                                                    })
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                                            label: "Text",
                                            value: label.text,
                                            onChange: (e)=>handleUpdateLabel(label.id, {
                                                    text: e.target.value
                                                }),
                                            fullWidth: true,
                                            sx: {
                                                mb: 2
                                            }
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                            sx: {
                                                display: 'flex',
                                                gap: 2,
                                                mb: 2
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                                                    label: "Position (%)",
                                                    type: "number",
                                                    value: label.position,
                                                    onChange: (e)=>{
                                                        const inputValue = e.target.value;
                                                        if ('' === inputValue) return void handleUpdateLabel(label.id, {
                                                            position: 0
                                                        });
                                                        const value = parseInt(inputValue, 10);
                                                        if (!Number.isNaN(value)) handleUpdateLabel(label.id, {
                                                            position: Math.max(0, Math.min(100, value))
                                                        });
                                                    },
                                                    onBlur: (e)=>{
                                                        if ('' === e.target.value) handleUpdateLabel(label.id, {
                                                            position: 0
                                                        });
                                                    },
                                                    inputProps: {
                                                        min: 0,
                                                        max: 100
                                                    },
                                                    sx: {
                                                        flex: 1
                                                    }
                                                }),
                                                isDoubleLineType && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Select, {
                                                    value: label.line || '1',
                                                    onChange: (e)=>handleUpdateLabel(label.id, {
                                                            line: e.target.value
                                                        }),
                                                    sx: {
                                                        flex: 1
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                                            value: "1",
                                                            children: "Line 1"
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                                            value: "2",
                                                            children: "Line 2"
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                            children: [
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                    variant: "caption",
                                                    color: "text.secondary",
                                                    children: "Height Offset"
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                                                    marks: true,
                                                    step: 10,
                                                    min: -100,
                                                    max: 100,
                                                    value: label.height || 0,
                                                    onChange: (e, value)=>handleUpdateLabel(label.id, {
                                                            height: value
                                                        })
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                                                    checked: false !== label.showLine,
                                                    onChange: (e)=>handleUpdateLabel(label.id, {
                                                            showLine: e.target.checked
                                                        })
                                                }),
                                                label: "Show Dotted Line"
                                            })
                                        })
                                    ]
                                }, label.id))
                        ]
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Section, {
                    title: "Color",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                            control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                                checked: useCustomColor,
                                onChange: (e)=>{
                                    setUseCustomColor(e.target.checked);
                                    if (!e.target.checked) updateConnector(connector.id, {
                                        customColor: ''
                                    });
                                }
                            }),
                            label: "Use Custom Color",
                            sx: {
                                mb: 2
                            }
                        }),
                        useCustomColor ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(CustomColorInput, {
                            value: connector.customColor || '#000000',
                            onChange: (color)=>{
                                updateConnector(connector.id, {
                                    customColor: color
                                });
                            }
                        }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorSelector, {
                            onChange: (color)=>updateConnector(connector.id, {
                                    color,
                                    customColor: ''
                                }),
                            activeColor: connector.color
                        })
                    ]
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Width",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                        marks: true,
                        step: 10,
                        min: 10,
                        max: 30,
                        value: connector.width,
                        onChange: (e, newWidth)=>{
                            updateConnector(connector.id, {
                                width: newWidth
                            });
                        }
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Line Style",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Select, {
                        value: connector.style || 'SOLID',
                        onChange: (e)=>{
                            updateConnector(connector.id, {
                                style: e.target.value
                            });
                        },
                        fullWidth: true,
                        sx: {
                            mb: 2
                        },
                        children: Object.values(connectorStyleOptions).map((style)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                value: style,
                                children: style
                            }, style))
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Line Type",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Select, {
                        value: connector.lineType || 'SINGLE',
                        onChange: (e)=>{
                            updateConnector(connector.id, {
                                lineType: e.target.value
                            });
                        },
                        fullWidth: true,
                        children: Object.values(connectorLineTypeOptions).map((type)=>{
                            let displayName = 'Double Line with Circle';
                            if ('SINGLE' === type) displayName = 'Single Line';
                            else if ('DOUBLE' === type) displayName = 'Double Line';
                            return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                value: type,
                                children: displayName
                            }, type);
                        })
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: false !== connector.showArrow,
                            onChange: (e)=>{
                                updateConnector(connector.id, {
                                    showArrow: e.target.checked
                                });
                            }
                        }),
                        label: "Show Arrow"
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DeleteButton, {
                            onClick: ()=>{
                                uiStateActions.setItemControls(null);
                                deleteConnector(connector.id);
                            }
                        })
                    })
                })
            ]
        })
    });
};
const TextBoxControls = ({ id })=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const textBox = useTextBox(id);
    const { updateTextBox, deleteTextBox } = useScene();
    if (!textBox) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ControlsContainer, {
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
            sx: {
                position: 'relative',
                paddingTop: '24px'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    "aria-label": "Close",
                    onClick: ()=>uiStateActions.setItemControls(null),
                    sx: {
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 2
                    },
                    size: "small",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Enter text",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TextField, {
                        value: textBox.content,
                        onChange: (e)=>{
                            updateTextBox(textBox.id, {
                                content: e.target.value
                            });
                        }
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Text size",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                        marks: true,
                        step: 0.3,
                        min: 0.3,
                        max: 0.9,
                        value: textBox.fontSize,
                        onChange: (e, newSize)=>{
                            updateTextBox(textBox.id, {
                                fontSize: newSize
                            });
                        }
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    title: "Alignment",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.ToggleButtonGroup, {
                        value: textBox.orientation,
                        exclusive: true,
                        onChange: (e, orientation)=>{
                            if (textBox.orientation === orientation || null === orientation) return;
                            updateTextBox(textBox.id, {
                                orientation
                            });
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.ToggleButton, {
                                value: ProjectionOrientationEnum.X,
                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.TextRotationNone, {
                                    sx: {
                                        transform: getIsoProjectionCss()
                                    }
                                })
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.ToggleButton, {
                                value: ProjectionOrientationEnum.Y,
                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.TextRotationNone, {
                                    sx: {
                                        transform: `scale(-1, 1) ${getIsoProjectionCss()} scale(-1, 1)`
                                    }
                                })
                            })
                        ]
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DeleteButton, {
                            onClick: ()=>{
                                uiStateActions.setItemControls(null);
                                deleteTextBox(textBox.id);
                            }
                        })
                    })
                })
            ]
        })
    });
};
const RectangleControls = ({ id })=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const rectangle = useRectangle(id);
    const { updateRectangle, deleteRectangle } = useScene();
    const [useCustomColor, setUseCustomColor] = (0, external_react_namespaceObject.useState)(!!rectangle?.customColor);
    if (!rectangle) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ControlsContainer, {
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
            sx: {
                position: 'relative'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    "aria-label": "Close",
                    onClick: ()=>uiStateActions.setItemControls(null),
                    sx: {
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        zIndex: 2
                    },
                    size: "small",
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(Section, {
                    title: "Color",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                            control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                                checked: useCustomColor,
                                onChange: (e)=>{
                                    setUseCustomColor(e.target.checked);
                                    if (!e.target.checked) updateRectangle(rectangle.id, {
                                        customColor: ''
                                    });
                                }
                            }),
                            label: "Use Custom Color",
                            sx: {
                                mb: 2
                            }
                        }),
                        useCustomColor ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(CustomColorInput, {
                            value: rectangle.customColor || '#000000',
                            onChange: (color)=>{
                                updateRectangle(rectangle.id, {
                                    customColor: color
                                });
                            }
                        }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorSelector, {
                            onChange: (color)=>{
                                updateRectangle(rectangle.id, {
                                    color,
                                    customColor: ''
                                });
                            },
                            activeColor: rectangle.color
                        })
                    ]
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Section, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DeleteButton, {
                            onClick: ()=>{
                                uiStateActions.setItemControls(null);
                                deleteRectangle(rectangle.id);
                            }
                        })
                    })
                })
            ]
        })
    });
};
const ItemControlsManager = ()=>{
    const itemControls = useUiStateStore((state)=>state.itemControls);
    const Controls = (0, external_react_namespaceObject.useMemo)(()=>{
        switch(itemControls?.type){
            case 'ITEM':
                return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(NodeControls, {
                    id: itemControls.id
                }, itemControls.id);
            case 'CONNECTOR':
                return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorControls, {
                    id: itemControls.id
                }, itemControls.id);
            case 'TEXTBOX':
                return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(TextBoxControls, {
                    id: itemControls.id
                }, itemControls.id);
            case 'RECTANGLE':
                return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(RectangleControls, {
                    id: itemControls.id
                }, itemControls.id);
            case 'ADD_ITEM':
                return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconSelectionControls, {});
            default:
                return null;
        }
    }, [
        itemControls
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            width: '100%'
        },
        children: Controls
    });
};
const Tooltip_namespaceObject = require("@mui/material/Tooltip");
var Tooltip_default = /*#__PURE__*/ __webpack_require__.n(Tooltip_namespaceObject);
const IconButton = ({ name, Icon, onClick, isActive = false, disabled = false, tooltipPosition = 'bottom' })=>{
    const theme = (0, material_namespaceObject.useTheme)();
    const iconColor = (0, external_react_namespaceObject.useMemo)(()=>{
        if (isActive) return 'grey.200';
        if (disabled) return 'grey.800';
        return 'grey.500';
    }, [
        disabled,
        isActive
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Tooltip_default(), {
        title: name,
        placement: tooltipPosition,
        enterDelay: 1000,
        enterNextDelay: 1000,
        arrow: true,
        sx: {
            bgcolor: 'primary.main'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
            variant: "text",
            onClick: onClick,
            sx: {
                borderRadius: 0,
                height: theme.customVars.toolMenu.height,
                width: theme.customVars.toolMenu.height,
                maxWidth: '100%',
                minWidth: 'auto',
                bgcolor: isActive ? 'primary.light' : void 0,
                p: 0,
                m: 0
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    svg: {
                        color: iconColor
                    }
                },
                children: Icon
            })
        })
    });
};
const ToolMenu = ()=>{
    const { createTextBox } = useScene();
    const { undo, redo, canUndo, canRedo } = useHistory();
    const mode = useUiStateStore((state)=>state.mode);
    const uiStateStoreActions = useUiStateStore((state)=>state.actions);
    const mousePosition = useUiStateStore((state)=>state.mouse.position.tile);
    const hotkeyProfile = useUiStateStore((state)=>state.hotkeyProfile);
    const hotkeys = HOTKEY_PROFILES[hotkeyProfile];
    const handleUndo = (0, external_react_namespaceObject.useCallback)(()=>{
        undo();
    }, [
        undo
    ]);
    const handleRedo = (0, external_react_namespaceObject.useCallback)(()=>{
        redo();
    }, [
        redo
    ]);
    const createTextBoxProxy = (0, external_react_namespaceObject.useCallback)(()=>{
        const textBoxId = generateId();
        createTextBox({
            ...TEXTBOX_DEFAULTS,
            id: textBoxId,
            tile: mousePosition
        });
        uiStateStoreActions.setMode({
            type: 'TEXTBOX',
            showCursor: false,
            id: textBoxId
        });
    }, [
        uiStateStoreActions,
        createTextBox,
        mousePosition
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
            direction: "row",
            spacing: 0.5,
            alignItems: "center",
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: "Undo (Ctrl+Z)",
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Undo, {}),
                    onClick: handleUndo,
                    disabled: !canUndo
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: "Redo (Ctrl+Y)",
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Redo, {}),
                    onClick: handleRedo,
                    disabled: !canRedo
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Select${hotkeys.select ? ` (${hotkeys.select.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.NearMeOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'CURSOR',
                            showCursor: true,
                            mousedownItem: null
                        });
                    },
                    isActive: 'CURSOR' === mode.type || 'DRAG_ITEMS' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Lasso select${hotkeys.lasso ? ` (${hotkeys.lasso.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.HighlightAltOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'LASSO',
                            showCursor: true,
                            selection: null,
                            isDragging: false
                        });
                    },
                    isActive: 'LASSO' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Freehand lasso${hotkeys.freehandLasso ? ` (${hotkeys.freehandLasso.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.GestureOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'FREEHAND_LASSO',
                            showCursor: true,
                            path: [],
                            selection: null,
                            isDragging: false
                        });
                    },
                    isActive: 'FREEHAND_LASSO' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Pan${hotkeys.pan ? ` (${hotkeys.pan.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.PanToolOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'PAN',
                            showCursor: false
                        });
                        uiStateStoreActions.setItemControls(null);
                    },
                    isActive: 'PAN' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Add item${hotkeys.addItem ? ` (${hotkeys.addItem.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.AddOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setItemControls({
                            type: 'ADD_ITEM'
                        });
                        uiStateStoreActions.setMode({
                            type: 'PLACE_ICON',
                            showCursor: true,
                            id: null
                        });
                    },
                    isActive: 'PLACE_ICON' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Rectangle${hotkeys.rectangle ? ` (${hotkeys.rectangle.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.CropSquareOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'RECTANGLE.DRAW',
                            showCursor: true,
                            id: null
                        });
                    },
                    isActive: 'RECTANGLE.DRAW' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Connector${hotkeys.connector ? ` (${hotkeys.connector.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.EastOutlined, {}),
                    onClick: ()=>{
                        uiStateStoreActions.setMode({
                            type: 'CONNECTOR',
                            id: null,
                            showCursor: true
                        });
                    },
                    isActive: 'CONNECTOR' === mode.type
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: `Text${hotkeys.text ? ` (${hotkeys.text.toUpperCase()})` : ''}`,
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Title, {}),
                    onClick: createTextBoxProxy,
                    isActive: 'TEXTBOX' === mode.type
                })
            ]
        })
    });
};
const external_dom_to_image_more_namespaceObject = require("dom-to-image-more");
var external_dom_to_image_more_default = /*#__PURE__*/ __webpack_require__.n(external_dom_to_image_more_namespaceObject);
const external_file_saver_namespaceObject = require("file-saver");
var external_file_saver_default = /*#__PURE__*/ __webpack_require__.n(external_file_saver_namespaceObject);
const generateGenericFilename = (extension)=>`isoflow-export-${new Date().toISOString()}.${extension}`;
const base64ToBlob = (base64, contentType, sliceSize = 512)=>{
    const byteCharacters = atob(base64);
    const byteArrays = [];
    for(let offset = 0; offset < byteCharacters.length; offset += sliceSize){
        const slice = byteCharacters.slice(offset, offset + sliceSize);
        const byteNumbers = new Array(slice.length);
        for(let i = 0; i < slice.length; i += 1)byteNumbers[i] = slice.charCodeAt(i);
        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
    }
    const blob = new Blob(byteArrays, {
        type: contentType
    });
    return blob;
};
const exportOptions_downloadFile = (data, filename)=>{
    external_file_saver_default().saveAs(data, filename);
};
const transformToCompactFormat = (model)=>{
    const { items, views, icons, title } = model;
    const compactItems = items.map((item, index)=>[
            item.name.substring(0, 30),
            item.icon || 'block',
            item.description?.substring(0, 100) || ''
        ]);
    const compactViews = views.map((view)=>{
        const positions = view.items.map((viewItem)=>{
            const itemIndex = items.findIndex((item)=>item.id === viewItem.id);
            return [
                itemIndex,
                viewItem.tile.x,
                viewItem.tile.y
            ];
        });
        const connections = view.connectors?.map((connector)=>{
            const fromIndex = items.findIndex((item)=>item.id === connector.anchors[0]?.ref.item);
            const toIndex = items.findIndex((item)=>item.id === connector.anchors[connector.anchors.length - 1]?.ref.item);
            return [
                fromIndex,
                toIndex
            ];
        }).filter((conn)=>-1 !== conn[0] && -1 !== conn[1]) || [];
        return [
            positions,
            connections
        ];
    });
    return {
        t: title?.substring(0, 40) || 'Untitled',
        i: compactItems,
        v: compactViews,
        _: {
            f: 'compact',
            v: '1.0'
        }
    };
};
const transformFromCompactFormat = (compactModel, iconLibrary = [])=>{
    const { t, i, v, _ } = compactModel;
    const fullItems = i.map((item, index)=>({
            id: `item_${index}`,
            name: item[0],
            icon: item[1],
            description: item[2] || ''
        }));
    const iconSet = new Set();
    i.forEach((item)=>{
        if (item[1]) iconSet.add(item[1]);
    });
    const fullIcons = Array.from(iconSet).map((iconName)=>{
        const existingIcon = iconLibrary.find((icon)=>icon.id === iconName || icon.name === iconName);
        if (existingIcon) return {
            id: iconName,
            name: existingIcon.name,
            url: existingIcon.url,
            collection: existingIcon.collection,
            isIsometric: existingIcon.isIsometric ?? true
        };
        return {
            id: iconName,
            name: iconName,
            url: '',
            isIsometric: true
        };
    });
    const fullViews = v.map((view, viewIndex)=>{
        const [positions, connections] = view;
        const viewItems = positions.map((pos)=>{
            const [itemIndex, x, y] = pos;
            return {
                id: `item_${itemIndex}`,
                tile: {
                    x,
                    y
                },
                labelHeight: 80
            };
        });
        const connectors = connections.map((conn, connIndex)=>{
            const [fromIndex, toIndex] = conn;
            return {
                id: `conn_${viewIndex}_${connIndex}`,
                color: 'color1',
                anchors: [
                    {
                        id: `a_${viewIndex}_${connIndex}_0`,
                        ref: {
                            item: `item_${fromIndex}`
                        }
                    },
                    {
                        id: `a_${viewIndex}_${connIndex}_1`,
                        ref: {
                            item: `item_${toIndex}`
                        }
                    }
                ],
                width: 10,
                description: '',
                style: 'SOLID'
            };
        });
        return {
            id: `view_${viewIndex}`,
            name: `View ${viewIndex + 1}`,
            items: viewItems,
            connectors,
            rectangles: [],
            textBoxes: []
        };
    });
    return {
        title: t,
        version: '1.0',
        items: fullItems,
        views: fullViews,
        icons: fullIcons,
        colors: [
            {
                id: 'color1',
                value: '#a5b8f3'
            }
        ]
    };
};
const exportAsJSON = (model)=>{
    const data = new Blob([
        JSON.stringify(model)
    ], {
        type: 'application/json;charset=utf-8'
    });
    exportOptions_downloadFile(data, generateGenericFilename('json'));
};
const exportAsCompactJSON = (model)=>{
    const compactModel = transformToCompactFormat(model);
    const data = new Blob([
        JSON.stringify(compactModel)
    ], {
        type: 'application/json;charset=utf-8'
    });
    exportOptions_downloadFile(data, generateGenericFilename('compact.json'));
};
const exportAsImage = async (el, size, scale = 1, bgcolor = '#ffffff')=>{
    const width = size ? size.width * scale : el.clientWidth * scale;
    const height = size ? size.height * scale : el.clientHeight * scale;
    const options = {
        width,
        height,
        cacheBust: true,
        bgcolor,
        quality: 1.0,
        style: 1 !== scale ? {
            transform: `scale(${scale})`,
            transformOrigin: 'top left'
        } : void 0
    };
    try {
        const imageData = await external_dom_to_image_more_default().toPng(el, options);
        return imageData;
    } catch (error) {
        console.error('Export failed, trying fallback method:', error);
        return await external_dom_to_image_more_default().toPng(el, {
            width,
            height,
            cacheBust: true,
            bgcolor
        });
    }
};
const useView = ()=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const sceneActions = useSceneStore((state)=>state.actions);
    const changeView = (0, external_react_namespaceObject.useCallback)((viewId, model)=>{
        const newState = view_view({
            action: 'SYNC_SCENE',
            payload: void 0,
            ctx: {
                viewId,
                state: {
                    model,
                    scene: INITIAL_SCENE_STATE
                }
            }
        });
        sceneActions.set(newState.scene);
        uiStateActions.setView(viewId);
    }, [
        uiStateActions,
        sceneActions
    ]);
    return {
        changeView
    };
};
const modelItemSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    name: constrainedStrings.name,
    description: constrainedStrings.description.optional(),
    icon: common_id.optional()
});
const modelItemsSchema = external_zod_namespaceObject.z.array(modelItemSchema);
const rectangleSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    color: common_id.optional(),
    customColor: external_zod_namespaceObject.z.string().optional(),
    from: common_coords,
    to: common_coords
});
const textBoxSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    tile: common_coords,
    content: constrainedStrings.name,
    fontSize: external_zod_namespaceObject.z.number().optional(),
    orientation: external_zod_namespaceObject.z.union([
        external_zod_namespaceObject.z.literal(ProjectionOrientationEnum.X),
        external_zod_namespaceObject.z.literal(ProjectionOrientationEnum.Y)
    ]).optional()
});
const viewItemSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    tile: common_coords,
    labelHeight: external_zod_namespaceObject.z.number().optional()
});
const viewSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    lastUpdated: external_zod_namespaceObject.z.string().datetime().optional(),
    name: constrainedStrings.name,
    description: constrainedStrings.description.optional(),
    items: external_zod_namespaceObject.z.array(viewItemSchema),
    rectangles: external_zod_namespaceObject.z.array(rectangleSchema).optional(),
    connectors: external_zod_namespaceObject.z.array(connectorSchema).optional(),
    textBoxes: external_zod_namespaceObject.z.array(textBoxSchema).optional()
});
const viewsSchema = external_zod_namespaceObject.z.array(viewSchema);
const iconSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    name: constrainedStrings.name,
    url: external_zod_namespaceObject.z.string(),
    collection: constrainedStrings.name.optional(),
    isIsometric: external_zod_namespaceObject.z.boolean().optional(),
    scale: external_zod_namespaceObject.z.number().min(0.1).max(3).optional()
});
const iconsSchema = external_zod_namespaceObject.z.array(iconSchema);
const colorSchema = external_zod_namespaceObject.z.object({
    id: common_id,
    value: external_zod_namespaceObject.z.string().max(7)
});
const colorsSchema = external_zod_namespaceObject.z.array(colorSchema);
const modelSchema = external_zod_namespaceObject.z.object({
    version: external_zod_namespaceObject.z.string().max(10).optional(),
    title: constrainedStrings.name,
    description: constrainedStrings.description.optional(),
    items: modelItemsSchema,
    views: viewsSchema,
    icons: iconsSchema,
    colors: colorsSchema
}).superRefine((model, ctx)=>{
    const issues = validation_validateModel({
        ...INITIAL_DATA,
        ...model
    });
    issues.forEach((issue)=>{
        ctx.addIssue({
            code: 'custom',
            params: issue.params,
            message: issue.message
        });
    });
});
const useInitialDataManager = ()=>{
    const [isReady, setIsReady] = (0, external_react_namespaceObject.useState)(false);
    const prevInitialData = (0, external_react_namespaceObject.useRef)(void 0);
    const model = useModelStore((state)=>state);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const rendererEl = useUiStateStore((state)=>state.rendererEl);
    const editorMode = useUiStateStore((state)=>state.editorMode);
    const { changeView } = useView();
    const load = (0, external_react_namespaceObject.useCallback)((_initialData)=>{
        if (!_initialData || prevInitialData.current === _initialData) return;
        if (prevInitialData.current && 'NON_INTERACTIVE' !== editorMode) {
            const prevConnectors = JSON.stringify(prevInitialData.current.views?.[0]?.connectors || []);
            const newConnectors = JSON.stringify(_initialData.views?.[0]?.connectors || []);
            const prevItems = JSON.stringify(prevInitialData.current.items || []);
            const newItems = JSON.stringify(_initialData.items || []);
            const prevIcons = JSON.stringify(prevInitialData.current.icons || []);
            const newIcons = JSON.stringify(_initialData.icons || []);
            const prevColors = JSON.stringify(prevInitialData.current.colors || []);
            const newColors = JSON.stringify(_initialData.colors || []);
            if (prevConnectors === newConnectors && prevItems === newItems && prevIcons === newIcons && prevColors === newColors) return;
        }
        setIsReady(false);
        const validationResult = modelSchema.safeParse(_initialData);
        if (!validationResult.success) {
            console.log(validationResult.error.issues);
            window.alert('There is an error in your model.');
            return;
        }
        const initialData = {
            ..._initialData
        };
        initialData.views = initialData.views.map((view)=>{
            if (!view.connectors) return view;
            const validConnectors = view.connectors.filter((connector)=>{
                const hasValidAnchors = connector.anchors.every((anchor)=>{
                    if (anchor.ref.item) return view.items.some((item)=>item.id === anchor.ref.item);
                    return true;
                });
                if (!hasValidAnchors) console.warn(`Removing connector ${connector.id} due to invalid item references`);
                return hasValidAnchors;
            });
            return {
                ...view,
                connectors: validConnectors
            };
        });
        if (0 === initialData.views.length) {
            const updates = view_view({
                action: 'CREATE_VIEW',
                payload: {},
                ctx: {
                    state: {
                        model: initialData,
                        scene: INITIAL_SCENE_STATE
                    },
                    viewId: generateId()
                }
            });
            Object.assign(initialData, updates.model);
        }
        prevInitialData.current = initialData;
        model.actions.set(initialData);
        const view = common_getItemByIdOrThrow(initialData.views, initialData.view ?? initialData.views[0].id);
        changeView(view.value.id, initialData);
        if (initialData.fitToView) {
            const rendererSize = rendererEl?.getBoundingClientRect();
            const { zoom, scroll } = renderer_getFitToViewParams(view.value, {
                width: rendererSize?.width ?? 0,
                height: rendererSize?.height ?? 0
            });
            uiStateActions.setScroll({
                position: scroll,
                offset: CoordsUtils.zero()
            });
            uiStateActions.setZoom(zoom);
        }
        const categoriesState = categoriseIcons(initialData.icons).map((collection)=>({
                id: collection.name,
                isExpanded: false
            }));
        uiStateActions.setIconCategoriesState(categoriesState);
        setIsReady(true);
    }, [
        changeView,
        model.actions,
        rendererEl,
        uiStateActions,
        editorMode
    ]);
    const clear = (0, external_react_namespaceObject.useCallback)(()=>{
        load({
            ...INITIAL_DATA,
            icons: model.icons,
            colors: model.colors
        });
        uiStateActions.resetUiState();
    }, [
        load,
        model.icons,
        model.colors,
        uiStateActions
    ]);
    return {
        load,
        clear,
        isReady
    };
};
const MenuItem = ({ onClick, Icon, children, disabled = false })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.MenuItem, {
        onClick: onClick,
        disabled: disabled,
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.ListItemIcon, {
                sx: {
                    opacity: disabled ? 0.5 : 1
                },
                children: Icon
            }),
            children
        ]
    });
const MainMenu = ()=>{
    const [anchorEl, setAnchorEl] = (0, external_react_namespaceObject.useState)(null);
    const model = useModelStore((state)=>modelFromModelStore(state));
    const isMainMenuOpen = useUiStateStore((state)=>state.isMainMenuOpen);
    const mainMenuOptions = useUiStateStore((state)=>state.mainMenuOptions);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const initialDataManager = useInitialDataManager();
    const { undo, redo, canUndo, canRedo, clearHistory } = useHistory();
    const { t } = useTranslation('mainMenu');
    const onToggleMenu = (0, external_react_namespaceObject.useCallback)((event)=>{
        setAnchorEl(event.currentTarget);
        uiStateActions.setIsMainMenuOpen(true);
    }, [
        uiStateActions
    ]);
    const gotoUrl = (0, external_react_namespaceObject.useCallback)((url)=>{
        try {
            const parsed = new URL(url);
            if ('https:' === parsed.protocol || 'http:' === parsed.protocol) window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
        } catch  {}
    }, []);
    const { load } = initialDataManager;
    const onOpenModel = (0, external_react_namespaceObject.useCallback)(async ()=>{
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'application/json';
        fileInput.onchange = async (event)=>{
            const file = event.target.files?.[0];
            if (!file) throw new Error('No file selected');
            const fileReader = new FileReader();
            fileReader.onerror = ()=>{
                window.alert('Could not read that file.');
            };
            fileReader.onload = async (e)=>{
                const parsed = parseModelFile(e.target?.result);
                if (!parsed.ok) return void window.alert(`Could not open this diagram.\n\n${parsed.detail}`);
                let modelData = parsed.value;
                try {
                    if (modelData._?.f === 'compact') {
                        modelData = transformFromCompactFormat(modelData, model.icons);
                        if (!isModelShaped(modelData)) return void window.alert('Could not open this diagram: the compact payload is invalid.');
                    }
                    load(modelData);
                    clearHistory();
                } catch (err) {
                    window.alert(`Could not open this diagram.\n\n${err instanceof Error ? err.message : 'Unexpected error'}`);
                }
            };
            fileReader.readAsText(file);
            uiStateActions.resetUiState();
        };
        await fileInput.click();
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        uiStateActions,
        load,
        clearHistory,
        model.icons
    ]);
    const onExportAsJSON = (0, external_react_namespaceObject.useCallback)(async ()=>{
        exportAsJSON(model);
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        model,
        uiStateActions
    ]);
    const onExportAsCompactJSON = (0, external_react_namespaceObject.useCallback)(async ()=>{
        exportAsCompactJSON(model);
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        model,
        uiStateActions
    ]);
    const onExportAsImage = (0, external_react_namespaceObject.useCallback)(()=>{
        uiStateActions.setIsMainMenuOpen(false);
        uiStateActions.setDialog(DialogTypeEnum.EXPORT_IMAGE);
    }, [
        uiStateActions
    ]);
    const { clear } = initialDataManager;
    const onClearCanvas = (0, external_react_namespaceObject.useCallback)(()=>{
        clear();
        clearHistory();
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        uiStateActions,
        clear,
        clearHistory
    ]);
    const handleUndo = (0, external_react_namespaceObject.useCallback)(()=>{
        undo();
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        undo,
        uiStateActions
    ]);
    const handleRedo = (0, external_react_namespaceObject.useCallback)(()=>{
        redo();
        uiStateActions.setIsMainMenuOpen(false);
    }, [
        redo,
        uiStateActions
    ]);
    const onOpenSettings = (0, external_react_namespaceObject.useCallback)(()=>{
        uiStateActions.setIsMainMenuOpen(false);
        uiStateActions.setDialog(DialogTypeEnum.SETTINGS);
    }, [
        uiStateActions
    ]);
    const sectionVisibility = (0, external_react_namespaceObject.useMemo)(()=>({
            actions: Boolean(mainMenuOptions.find((opt)=>opt.includes('ACTION') || opt.includes('EXPORT'))),
            links: Boolean(mainMenuOptions.find((opt)=>opt.includes('LINK'))),
            version: Boolean(mainMenuOptions.includes('VERSION'))
        }), [
        mainMenuOptions
    ]);
    if (0 === mainMenuOptions.length) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(UiElement, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Menu, {}),
                name: "Main menu",
                onClick: onToggleMenu,
                isActive: isMainMenuOpen
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Menu, {
                anchorEl: anchorEl,
                open: isMainMenuOpen,
                onClose: ()=>{
                    uiStateActions.setIsMainMenuOpen(false);
                },
                elevation: 0,
                sx: {
                    mt: 2
                },
                MenuListProps: {
                    sx: {
                        minWidth: '250px',
                        py: 0
                    }
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Card, {
                    sx: {
                        py: 1
                    },
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: handleUndo,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Undo, {}),
                            disabled: !canUndo,
                            children: t('undo')
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: handleRedo,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Redo, {}),
                            disabled: !canRedo,
                            children: t('redo')
                        }),
                        (canUndo || canRedo) && sectionVisibility.actions && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
                        mainMenuOptions.includes('ACTION.OPEN') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onOpenModel,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.FolderOpen, {}),
                            children: t('open')
                        }),
                        mainMenuOptions.includes('EXPORT.JSON') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onExportAsJSON,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.DataObject, {}),
                            children: t('exportJson')
                        }),
                        mainMenuOptions.includes('EXPORT.JSON') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onExportAsCompactJSON,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.DataObject, {}),
                            children: t('exportCompactJson')
                        }),
                        mainMenuOptions.includes('EXPORT.PNG') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onExportAsImage,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ImageOutlined, {}),
                            children: t('exportImage')
                        }),
                        mainMenuOptions.includes('ACTION.CLEAR_CANVAS') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onClearCanvas,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.DeleteOutline, {}),
                            children: t('clearCanvas')
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                            onClick: onOpenSettings,
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Settings, {}),
                            children: t('settings')
                        }),
                        sectionVisibility.links && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
                                mainMenuOptions.includes('LINK.GITHUB') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                                    onClick: ()=>gotoUrl("https://github.com/stan-smith/FossFLOW.git"),
                                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.GitHub, {}),
                                    children: t('gitHub')
                                })
                            ]
                        }),
                        sectionVisibility.version && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {}),
                                mainMenuOptions.includes('VERSION') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MenuItem, {
                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                        variant: "body2",
                                        color: "text.secondary",
                                        children: [
                                            "FossFLOW v",
                                            "1.9.2"
                                        ]
                                    })
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
};
const ZoomControls = ()=>{
    const uiStateStoreActions = useUiStateStore((state)=>state.actions);
    const zoom = useUiStateStore((state)=>state.zoom);
    const { fitToView } = useDiagramUtils();
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
        direction: "row",
        spacing: 1,
        alignItems: "center",
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                    direction: "row",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                            name: "Zoom out",
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Remove, {}),
                            onClick: uiStateStoreActions.decrementZoom,
                            disabled: zoom >= MAX_ZOOM
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {
                            orientation: "vertical",
                            flexItem: true
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                            sx: {
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                minWidth: toPx(60)
                            },
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                variant: "body2",
                                color: "text.secondary",
                                children: [
                                    Math.ceil(100 * zoom),
                                    "%"
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {
                            orientation: "vertical",
                            flexItem: true
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                            name: "Zoom in",
                            Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Add, {}),
                            onClick: uiStateStoreActions.incrementZoom,
                            disabled: zoom <= MIN_ZOOM
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: "Fit to screen",
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.CropFreeOutlined, {}),
                    onClick: fitToView
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconButton, {
                    name: "Help (F1)",
                    Icon: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Help, {}),
                    onClick: ()=>uiStateStoreActions.setDialog(DialogTypeEnum.HELP)
                })
            })
        ]
    });
};
const Value = ({ value })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            display: 'inline-block',
            bgcolor: 'grey.300',
            wordWrap: 'break-word',
            py: 0.25,
            px: 0.5,
            border: (theme)=>`1px solid ${theme.palette.grey[400]}`,
            borderRadius: 2,
            maxWidth: 200
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
            sx: {
                fontSize: '0.8em'
            },
            variant: "body2",
            children: value
        })
    });
const LineItem = ({ title, value })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            display: 'flex',
            width: '100%',
            py: 1,
            borderBottom: (theme)=>`1px solid ${theme.palette.grey[300]}`
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    width: 100
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    children: title
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                sx: {
                    flexGrow: 1
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Value, {
                    value: value.toString()
                })
            })
        ]
    });
const DebugUtils = ()=>{
    const uiState = useUiStateStore(({ scroll, mouse, zoom, mode, rendererEl })=>({
            scroll,
            mouse,
            zoom,
            mode,
            rendererEl
        }));
    const scene = useScene();
    const { size: rendererSize } = useResizeObserver(uiState.rendererEl);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            width: '100%',
            height: '100%',
            bgcolor: 'common.white',
            px: 2,
            py: 1
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Mouse",
                value: `${uiState.mouse.position.tile.x}, ${uiState.mouse.position.tile.y}`
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Mouse down",
                value: uiState.mouse.mousedown ? `${uiState.mouse.mousedown.tile.x}, ${uiState.mouse.mousedown.tile.y}` : 'null'
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Mouse delta",
                value: uiState.mouse.delta ? `${uiState.mouse.delta.tile.x}, ${uiState.mouse.delta.tile.y}` : 'null'
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Scroll",
                value: `${uiState.scroll.position.x}, ${uiState.scroll.position.y}`
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Zoom",
                value: uiState.zoom
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Size",
                value: `${rendererSize.width}, ${rendererSize.height}`
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Scene info",
                value: `${scene.items.length} items in scene`
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Mode",
                value: uiState.mode.type
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LineItem, {
                title: "Mode data",
                value: JSON.stringify(uiState.mode, null, 2)
            })
        ]
    });
};
const ContextMenu = ({ onClose, anchorEl, menuItems })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Menu, {
        open: !!anchorEl,
        anchorEl: anchorEl,
        onClose: onClose,
        children: menuItems.map((item, index)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                onClick: item.onClick,
                children: item.label
            }, index))
    });
const ContextMenuManager = ({ anchorEl })=>{
    const scene = useScene();
    const model = useModelStore((state)=>state);
    const contextMenu = useUiStateStore((state)=>state.contextMenu);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const onClose = (0, external_react_namespaceObject.useCallback)(()=>{
        uiStateActions.setContextMenu(null);
    }, [
        uiStateActions
    ]);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ContextMenu, {
        anchorEl: anchorEl,
        onClose: onClose,
        menuItems: [
            {
                label: 'Add Node',
                onClick: ()=>{
                    if (!contextMenu) return;
                    if (model.icons.length > 0) {
                        const modelItemId = generateId();
                        const firstIcon = model.icons[0];
                        const targetTile = findNearestUnoccupiedTile(contextMenu.tile, scene) || contextMenu.tile;
                        scene.placeIcon({
                            modelItem: {
                                id: modelItemId,
                                name: 'Untitled',
                                icon: firstIcon.id
                            },
                            viewItem: {
                                ...VIEW_ITEM_DEFAULTS,
                                id: modelItemId,
                                tile: targetTile
                            }
                        });
                    }
                    onClose();
                }
            },
            {
                label: 'Add Rectangle',
                onClick: ()=>{
                    if (!contextMenu) return;
                    if (model.colors.length > 0) scene.createRectangle({
                        id: generateId(),
                        color: model.colors[0].id,
                        from: contextMenu.tile,
                        to: contextMenu.tile
                    });
                    onClose();
                }
            }
        ]
    });
};
const Loader = ({ size = 1, color = 'primary', isInline })=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: isInline ? 'auto' : '100%',
            height: isInline ? 'auto' : '100%'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.CircularProgress, {
            size: 20 * size,
            color: color
        })
    });
const ExportImageDialog = ({ onClose, quality = 1.5 })=>{
    const containerRef = (0, external_react_namespaceObject.useRef)(null);
    const cropCanvasRef = (0, external_react_namespaceObject.useRef)(null);
    const isExporting = (0, external_react_namespaceObject.useRef)(false);
    const [isDragging, setIsDragging] = (0, external_react_namespaceObject.useState)(false);
    const [dragStart, setDragStart] = (0, external_react_namespaceObject.useState)(null);
    const currentView = useUiStateStore((state)=>state.view);
    const [imageData, setImageData] = external_react_default().useState();
    const [croppedImageData, setCroppedImageData] = (0, external_react_namespaceObject.useState)();
    const [exportError, setExportError] = (0, external_react_namespaceObject.useState)(false);
    const { getUnprojectedBounds } = useDiagramUtils();
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const model = useModelStore((state)=>modelFromModelStore(state));
    const [cropToContent, setCropToContent] = (0, external_react_namespaceObject.useState)(false);
    const [cropArea, setCropArea] = (0, external_react_namespaceObject.useState)(null);
    const [isInCropMode, setIsInCropMode] = (0, external_react_namespaceObject.useState)(false);
    const [exportScale, setExportScale] = (0, external_react_namespaceObject.useState)(2);
    const [scaleMode, setScaleMode] = (0, external_react_namespaceObject.useState)('preset');
    const dpiPresets = [
        {
            label: '1x (72 DPI)',
            value: 1
        },
        {
            label: '2x (144 DPI)',
            value: 2
        },
        {
            label: '3x (216 DPI)',
            value: 3
        },
        {
            label: '4x (288 DPI)',
            value: 4
        }
    ];
    const bounds = (0, external_react_namespaceObject.useMemo)(()=>getUnprojectedBounds(), [
        getUnprojectedBounds
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        uiStateActions.setMode({
            type: 'INTERACTIONS_DISABLED',
            showCursor: false
        });
    }, [
        uiStateActions
    ]);
    const [transparentBackground, setTransparentBackground] = (0, external_react_namespaceObject.useState)(false);
    const [backgroundColor, setBackgroundColor] = (0, external_react_namespaceObject.useState)(customVars.customPalette.diagramBg);
    const exportImage = (0, external_react_namespaceObject.useCallback)(()=>{
        if (!containerRef.current || isExporting.current) return;
        isExporting.current = true;
        const containerSize = {
            width: bounds.width,
            height: bounds.height
        };
        exportAsImage(containerRef.current, containerSize, exportScale, transparentBackground ? 'transparent' : backgroundColor).then((data)=>{
            setImageData(data);
            isExporting.current = false;
        }).catch((err)=>{
            console.error(err);
            setExportError(true);
            isExporting.current = false;
        });
    }, [
        bounds,
        exportScale,
        transparentBackground,
        backgroundColor
    ]);
    const cropImage = (0, external_react_namespaceObject.useCallback)((cropArea, sourceImage)=>new Promise((resolve, reject)=>{
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.onload = ()=>{
                const displayCanvas = cropCanvasRef.current;
                if (!displayCanvas) return void reject(new Error('Display canvas not found'));
                const scaleX = img.width / displayCanvas.width;
                const scaleY = img.height / displayCanvas.height;
                const actualCropArea = {
                    x: cropArea.x * scaleX,
                    y: cropArea.y * scaleY,
                    width: cropArea.width * scaleX,
                    height: cropArea.height * scaleY
                };
                canvas.width = actualCropArea.width;
                canvas.height = actualCropArea.height;
                if (ctx) {
                    ctx.drawImage(img, actualCropArea.x, actualCropArea.y, actualCropArea.width, actualCropArea.height, 0, 0, actualCropArea.width, actualCropArea.height);
                    const croppedDataUrl = canvas.toDataURL('image/png');
                    canvas.width = 0;
                    canvas.height = 0;
                    resolve(croppedDataUrl);
                } else reject(new Error('Could not get canvas context'));
            };
            img.onerror = ()=>reject(new Error('Failed to load image'));
            img.src = sourceImage;
        }), []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (cropToContent && cropArea && imageData && !isInCropMode) cropImage(cropArea, imageData).then(setCroppedImageData).catch(console.error);
        else if (!cropToContent || !cropArea) setCroppedImageData(void 0);
    }, [
        cropArea,
        imageData,
        cropToContent,
        cropImage,
        isInCropMode
    ]);
    const handleMouseDown = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (!isInCropMode) return;
        e.preventDefault();
        const canvas = cropCanvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setDragStart({
            x,
            y
        });
        setIsDragging(true);
        setCropArea(null);
    }, [
        isInCropMode
    ]);
    const handleMouseMove = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (!isDragging || !dragStart || !isInCropMode) return;
        e.preventDefault();
        const canvas = cropCanvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const newCropArea = {
            x: Math.min(dragStart.x, x),
            y: Math.min(dragStart.y, y),
            width: Math.abs(x - dragStart.x),
            height: Math.abs(y - dragStart.y)
        };
        setCropArea(newCropArea);
    }, [
        isDragging,
        dragStart,
        isInCropMode
    ]);
    const handleMouseUp = (0, external_react_namespaceObject.useCallback)((e)=>{
        if (!isDragging) return;
        e.preventDefault();
        setIsDragging(false);
        setDragStart(null);
    }, [
        isDragging
    ]);
    const handleMouseLeave = (0, external_react_namespaceObject.useCallback)(()=>{
        setIsDragging(false);
        setDragStart(null);
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const canvas = cropCanvasRef.current;
        if (!canvas || !imageData) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const img = new Image();
        img.onload = ()=>{
            img.width, canvas.width;
            img.height, canvas.height;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (transparentBackground) {
                const squareSize = 10;
                for(let y = 0; y < canvas.height; y += squareSize)for(let x = 0; x < canvas.width; x += squareSize){
                    ctx.fillStyle = (x / squareSize + y / squareSize) % 2 === 0 ? '#f0f0f0' : 'transparent';
                    ctx.fillRect(x, y, squareSize, squareSize);
                }
            }
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            if (isInCropMode) {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                if (cropArea && cropArea.width > 5 && cropArea.height > 5) {
                    ctx.clearRect(cropArea.x, cropArea.y, cropArea.width, cropArea.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    ctx.save();
                    ctx.globalCompositeOperation = 'source-over';
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
                    if (cropArea.y > 0) ctx.fillRect(0, 0, canvas.width, cropArea.y);
                    if (cropArea.y + cropArea.height < canvas.height) ctx.fillRect(0, cropArea.y + cropArea.height, canvas.width, canvas.height - (cropArea.y + cropArea.height));
                    if (cropArea.x > 0) ctx.fillRect(0, cropArea.y, cropArea.x, cropArea.height);
                    if (cropArea.x + cropArea.width < canvas.width) ctx.fillRect(cropArea.x + cropArea.width, cropArea.y, canvas.width - (cropArea.x + cropArea.width), cropArea.height);
                    ctx.restore();
                    ctx.strokeStyle = '#2196f3';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(cropArea.x, cropArea.y, cropArea.width, cropArea.height);
                }
                if (!cropArea || cropArea.width <= 5 || cropArea.height <= 5) {
                    ctx.fillStyle = 'white';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText('Click and drag to select crop area', 10, 25);
                }
            }
        };
        img.src = imageData;
    }, [
        imageData,
        isInCropMode,
        cropArea,
        transparentBackground
    ]);
    const [showGrid, setShowGrid] = (0, external_react_namespaceObject.useState)(false);
    const handleShowGridChange = (checked)=>{
        setShowGrid(checked);
    };
    const [expandLabels, setExpandLabels] = (0, external_react_namespaceObject.useState)(true);
    const handleExpandLabelsChange = (checked)=>{
        setExpandLabels(checked);
    };
    const handleTransparentBackgroundChange = (checked)=>{
        setTransparentBackground(checked);
        checked ? setBackgroundColor('transparent') : setBackgroundColor(customVars.customPalette.diagramBg);
    };
    const handleBackgroundColorChange = (color)=>{
        setBackgroundColor(color);
    };
    const handleCropToContentChange = (checked)=>{
        setCropToContent(checked);
        if (checked) {
            setIsInCropMode(true);
            setCropArea(null);
            setCroppedImageData(void 0);
            setIsDragging(false);
            setDragStart(null);
        } else {
            setIsInCropMode(false);
            setCropArea(null);
            setCroppedImageData(void 0);
            setIsDragging(false);
            setDragStart(null);
        }
    };
    const handleRecrop = ()=>{
        setIsInCropMode(true);
        setCropArea(null);
        setCroppedImageData(void 0);
        setIsDragging(false);
        setDragStart(null);
    };
    const handleAcceptCrop = ()=>{
        setIsInCropMode(false);
    };
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!cropToContent) {
            let cancelled = false;
            setImageData(void 0);
            setExportError(false);
            isExporting.current = false;
            const timer = setTimeout(()=>{
                if (!cancelled) exportImage();
            }, 200);
            return ()=>{
                cancelled = true;
                clearTimeout(timer);
            };
        }
    }, [
        showGrid,
        backgroundColor,
        expandLabels,
        exportImage,
        cropToContent,
        exportScale,
        transparentBackground
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!imageData) {
            const timer = setTimeout(()=>{
                exportImage();
            }, 200);
            return ()=>clearTimeout(timer);
        }
    }, [
        exportImage,
        imageData
    ]);
    const downloadFile = (0, external_react_namespaceObject.useCallback)(()=>{
        const dataToDownload = croppedImageData || imageData;
        if (!dataToDownload) return;
        const data = base64ToBlob(dataToDownload.replace('data:image/png;base64,', ''), 'image/png;charset=utf-8');
        exportOptions_downloadFile(data, generateGenericFilename('png'));
    }, [
        imageData,
        croppedImageData
    ]);
    const displayImage = croppedImageData || imageData;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Dialog, {
        open: true,
        onClose: onClose,
        maxWidth: "md",
        fullWidth: true,
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.DialogTitle, {
                children: "Export as image"
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.DialogContent, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                    spacing: 2,
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Alert, {
                            severity: "info",
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                    children: "Browser Compatibility Notice"
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("br", {}),
                                "For best results, please use Chrome or Edge. Firefox currently has compatibility issues with the export feature."
                            ]
                        }),
                        !imageData && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                    sx: {
                                        position: 'absolute',
                                        width: 0,
                                        height: 0,
                                        overflow: 'hidden'
                                    },
                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                        ref: containerRef,
                                        sx: {
                                            position: 'absolute',
                                            top: 0,
                                            left: 0
                                        },
                                        style: {
                                            width: bounds.width,
                                            height: bounds.height
                                        },
                                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Isoflow, {
                                            editorMode: "NON_INTERACTIVE",
                                            initialData: {
                                                ...model,
                                                fitToView: true,
                                                view: currentView
                                            },
                                            renderer: {
                                                showGrid,
                                                backgroundColor,
                                                expandLabels
                                            }
                                        })
                                    })
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                    sx: {
                                        position: 'relative',
                                        top: 0,
                                        left: 0,
                                        width: 500,
                                        height: 300,
                                        bgcolor: 'common.white'
                                    },
                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Loader, {
                                        size: 2
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                            alignItems: "center",
                            spacing: 2,
                            children: [
                                displayImage && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                    sx: {
                                        position: 'relative',
                                        maxWidth: '100%'
                                    },
                                    children: cropToContent && !croppedImageData ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                        children: [
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("canvas", {
                                                ref: cropCanvasRef,
                                                width: 500,
                                                height: 300,
                                                style: {
                                                    maxWidth: '100%',
                                                    maxHeight: '300px',
                                                    cursor: isInCropMode ? isDragging ? 'grabbing' : 'crosshair' : 'default',
                                                    border: isInCropMode ? '2px solid #2196f3' : 'none',
                                                    userSelect: 'none'
                                                },
                                                onMouseDown: handleMouseDown,
                                                onMouseMove: handleMouseMove,
                                                onMouseUp: handleMouseUp,
                                                onMouseLeave: handleMouseLeave,
                                                onContextMenu: (e)=>e.preventDefault()
                                            }),
                                            isInCropMode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                                sx: {
                                                    mt: 1
                                                },
                                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                    variant: "caption",
                                                    color: "primary",
                                                    children: "Click and drag to select the area you want to export"
                                                })
                                            })
                                        ]
                                    }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                        component: "img",
                                        sx: {
                                            maxWidth: '100%',
                                            maxHeight: '300px',
                                            objectFit: 'contain',
                                            backgroundImage: transparentBackground ? 'linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)' : void 0,
                                            backgroundSize: transparentBackground ? '20px 20px' : void 0,
                                            backgroundPosition: transparentBackground ? '0 0, 0 10px, 10px -10px, -10px 0px' : void 0
                                        },
                                        src: displayImage,
                                        alt: "preview"
                                    })
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                    sx: {
                                        width: '100%'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                            component: "fieldset",
                                            children: [
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                    variant: "caption",
                                                    component: "legend",
                                                    children: "Options"
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                    label: "Show grid",
                                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                                        size: "small",
                                                        checked: showGrid,
                                                        onChange: (event)=>{
                                                            handleShowGridChange(event.target.checked);
                                                        }
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                    label: "Expand descriptions",
                                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                                        size: "small",
                                                        checked: expandLabels,
                                                        onChange: (event)=>{
                                                            handleExpandLabelsChange(event.target.checked);
                                                        }
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                    label: "Crop to content",
                                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                                        size: "small",
                                                        checked: cropToContent,
                                                        onChange: (event)=>{
                                                            handleCropToContentChange(event.target.checked);
                                                        }
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                    label: "Background color",
                                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ColorPicker, {
                                                        value: backgroundColor,
                                                        onChange: handleBackgroundColorChange,
                                                        disabled: transparentBackground
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                                    label: "Transparent background",
                                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                                        size: "small",
                                                        checked: transparentBackground,
                                                        onChange: (event)=>{
                                                            handleTransparentBackgroundChange(event.target.checked);
                                                        }
                                                    })
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                                    sx: {
                                                        mt: 2,
                                                        mb: 1
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                            variant: "caption",
                                                            component: "div",
                                                            sx: {
                                                                mb: 1
                                                            },
                                                            children: "Export Quality (DPI)"
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControl, {
                                                            fullWidth: true,
                                                            size: "small",
                                                            sx: {
                                                                mb: 1
                                                            },
                                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Select, {
                                                                value: 'preset' === scaleMode ? exportScale : 'custom',
                                                                onChange: (event)=>{
                                                                    const value = event.target.value;
                                                                    if ('custom' === value) setScaleMode('custom');
                                                                    else {
                                                                        setScaleMode('preset');
                                                                        setExportScale(Number(value));
                                                                    }
                                                                },
                                                                children: [
                                                                    dpiPresets.map((preset)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                                                            value: preset.value,
                                                                            children: preset.label
                                                                        }, preset.value)),
                                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                                                        value: "custom",
                                                                        children: "Custom"
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        'custom' === scaleMode && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                                            sx: {
                                                                px: 1
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                                                    variant: "caption",
                                                                    gutterBottom: true,
                                                                    children: [
                                                                        "Scale: ",
                                                                        exportScale.toFixed(1),
                                                                        "x (",
                                                                        (72 * exportScale).toFixed(0),
                                                                        " DPI)"
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                                                                    value: exportScale,
                                                                    onChange: (_, value)=>setExportScale(value),
                                                                    min: 1,
                                                                    max: 5,
                                                                    step: 0.1,
                                                                    marks: [
                                                                        {
                                                                            value: 1,
                                                                            label: '1x'
                                                                        },
                                                                        {
                                                                            value: 2,
                                                                            label: '2x'
                                                                        },
                                                                        {
                                                                            value: 3,
                                                                            label: '3x'
                                                                        },
                                                                        {
                                                                            value: 4,
                                                                            label: '4x'
                                                                        },
                                                                        {
                                                                            value: 5,
                                                                            label: '5x'
                                                                        }
                                                                    ],
                                                                    valueLabelDisplay: "auto",
                                                                    valueLabelFormat: (value)=>`${value.toFixed(1)}x`
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        cropToContent && imageData && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                            sx: {
                                                mt: 2
                                            },
                                            children: croppedImageData ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                                                direction: "row",
                                                spacing: 1,
                                                children: [
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                                        variant: "outlined",
                                                        size: "small",
                                                        onClick: handleRecrop,
                                                        children: "Recrop"
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                        variant: "caption",
                                                        sx: {
                                                            alignSelf: 'center'
                                                        },
                                                        children: "Crop applied successfully"
                                                    })
                                                ]
                                            }) : cropArea ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                                                direction: "row",
                                                spacing: 1,
                                                children: [
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                                        variant: "contained",
                                                        size: "small",
                                                        onClick: handleAcceptCrop,
                                                        children: "Apply Crop"
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                                        variant: "outlined",
                                                        size: "small",
                                                        onClick: ()=>setCropArea(null),
                                                        children: "Clear Selection"
                                                    })
                                                ]
                                            }) : isInCropMode ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "caption",
                                                color: "text.secondary",
                                                children: 'Select an area to crop, or uncheck "Crop to content" to use full image'
                                            }) : null
                                        })
                                    ]
                                }),
                                displayImage && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Stack, {
                                    sx: {
                                        width: '100%'
                                    },
                                    alignItems: "flex-end",
                                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                                        direction: "row",
                                        spacing: 2,
                                        children: [
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                                variant: "text",
                                                onClick: onClose,
                                                children: "Cancel"
                                            }),
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                                                onClick: downloadFile,
                                                disabled: cropToContent && isInCropMode && !croppedImageData,
                                                children: "Download as PNG"
                                            })
                                        ]
                                    })
                                })
                            ]
                        }),
                        exportError && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Alert, {
                            severity: "error",
                            children: "Could not export image"
                        })
                    ]
                })
            })
        ]
    });
};
const HelpDialog = ()=>{
    const { t } = useTranslation('helpDialog');
    const dialog = useUiStateStore((state)=>state.dialog);
    const setDialog = useUiStateStore((state)=>state.actions.setDialog);
    const isOpen = dialog === DialogTypeEnum.HELP;
    const handleClose = ()=>{
        setDialog(null);
    };
    const keyboardShortcuts = [
        {
            action: t('undoAction'),
            shortcut: 'Ctrl+Z',
            description: t("undoDescription")
        },
        {
            action: t('redoAction'),
            shortcut: 'Ctrl+Y',
            description: t("redoDescription")
        },
        {
            action: t('redoAltAction'),
            shortcut: 'Ctrl+Shift+Z',
            description: t("redoAltDescription")
        },
        {
            action: t('helpAction'),
            shortcut: 'F1',
            description: t("helpDescription")
        },
        {
            action: t('zoomInAction'),
            shortcut: t('zoomInShortcut'),
            description: t("zoomInDescription")
        },
        {
            action: t('zoomOutAction'),
            shortcut: t('zoomOutShortcut'),
            description: t("zoomOutDescription")
        },
        {
            action: t('panCanvasAction'),
            shortcut: t('panCanvasShortcut'),
            description: t("panCanvasDescription")
        },
        {
            action: t('contextMenuAction'),
            shortcut: t('contextMenuShortcut'),
            description: t("contextMenuDescription")
        }
    ];
    const mouseInteractions = [
        {
            action: t('selectToolAction'),
            shortcut: t('selectToolShortcut'),
            description: t("selectToolDescription")
        },
        {
            action: t('panToolAction'),
            shortcut: t('panToolShortcut'),
            description: t("panToolDescription")
        },
        {
            action: t('addItemAction'),
            shortcut: t('addItemShortcut'),
            description: t("addItemDescription")
        },
        {
            action: t('drawRectangleAction'),
            shortcut: t('drawRectangleShortcut'),
            description: t("drawRectangleDescription")
        },
        {
            action: t('createConnectorAction'),
            shortcut: t('createConnectorShortcut'),
            description: t("createConnectorDescription")
        },
        {
            action: t('addTextAction'),
            shortcut: t('addTextShortcut'),
            description: t("addTextDescription")
        }
    ];
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Dialog, {
        open: isOpen,
        onClose: handleClose,
        maxWidth: "md",
        fullWidth: true,
        PaperProps: {
            sx: {
                minHeight: '60vh'
            }
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.DialogTitle, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                            variant: "h6",
                            component: "div",
                            children: t('title')
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                            onClick: handleClose,
                            sx: {
                                minWidth: 'auto',
                                p: 1,
                                bgcolor: 'transparent',
                                boxShadow: 'none',
                                '&:hover': {
                                    bgcolor: 'transparent'
                                },
                                '&:focus': {
                                    bgcolor: 'transparent'
                                },
                                '&:active': {
                                    bgcolor: 'transparent'
                                }
                            },
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.DialogContent, {
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        sx: {
                            mb: 3
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                variant: "h6",
                                gutterBottom: true,
                                children: t('keyboardShortcuts')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableContainer, {
                                component: material_namespaceObject.Paper,
                                variant: "outlined",
                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Table, {
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableHead, {
                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                                children: [
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t('action')
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t('shortcut')
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t("description")
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableBody, {
                                            children: keyboardShortcuts.map((shortcut, index)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                                    children: [
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: shortcut.action
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("code", {
                                                                style: {
                                                                    backgroundColor: '#f5f5f5',
                                                                    padding: '2px 6px',
                                                                    borderRadius: '4px',
                                                                    fontFamily: 'monospace'
                                                                },
                                                                children: shortcut.shortcut
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: shortcut.description
                                                        })
                                                    ]
                                                }, index))
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {
                        sx: {
                            my: 3
                        }
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                variant: "h6",
                                gutterBottom: true,
                                children: t('mouseInteractions')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableContainer, {
                                component: material_namespaceObject.Paper,
                                variant: "outlined",
                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Table, {
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableHead, {
                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                                children: [
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t('action')
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t('method')
                                                    }),
                                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                        sx: {
                                                            fontWeight: 'bold'
                                                        },
                                                        children: t("description")
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableBody, {
                                            children: mouseInteractions.map((interaction, index)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                                    children: [
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: interaction.action
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("code", {
                                                                style: {
                                                                    backgroundColor: '#f5f5f5',
                                                                    padding: '2px 6px',
                                                                    borderRadius: '4px',
                                                                    fontFamily: 'monospace'
                                                                },
                                                                children: interaction.shortcut
                                                            })
                                                        }),
                                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                                            children: interaction.description
                                                        })
                                                    ]
                                                }, index))
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            mt: 3,
                            p: 2,
                            bgcolor: 'info.light',
                            borderRadius: 1
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                            variant: "body2",
                            color: "info.contrastText",
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                    children: t('note')
                                }),
                                " ",
                                t('noteContent')
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.DialogActions, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                    onClick: handleClose,
                    variant: "contained",
                    children: t('close')
                })
            })
        ]
    });
};
const HotkeySettings = ()=>{
    const hotkeyProfile = useUiStateStore((state)=>state.hotkeyProfile);
    const setHotkeyProfile = useUiStateStore((state)=>state.actions.setHotkeyProfile);
    const { t } = useTranslation();
    const currentMapping = HOTKEY_PROFILES[hotkeyProfile];
    const tools = [
        {
            name: t('settings.hotkeys.toolSelect'),
            key: currentMapping.select
        },
        {
            name: t('settings.hotkeys.toolPan'),
            key: currentMapping.pan
        },
        {
            name: t('settings.hotkeys.toolAddItem'),
            key: currentMapping.addItem
        },
        {
            name: t('settings.hotkeys.toolRectangle'),
            key: currentMapping.rectangle
        },
        {
            name: t('settings.hotkeys.toolConnector'),
            key: currentMapping.connector
        },
        {
            name: t('settings.hotkeys.toolText'),
            key: currentMapping.text
        }
    ];
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            p: 2
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "h6",
                gutterBottom: true,
                children: t('settings.hotkeys.title')
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.FormControl, {
                fullWidth: true,
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.InputLabel, {
                        children: t('settings.hotkeys.profile')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Select, {
                        value: hotkeyProfile,
                        label: t('settings.hotkeys.profile'),
                        onChange: (e)=>setHotkeyProfile(e.target.value),
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                value: "qwerty",
                                children: t('settings.hotkeys.profileQwerty')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                value: "smnrct",
                                children: t('settings.hotkeys.profileSmnrct')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.MenuItem, {
                                value: "none",
                                children: t('settings.hotkeys.profileNone')
                            })
                        ]
                    })
                ]
            }),
            'none' !== hotkeyProfile && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableContainer, {
                component: material_namespaceObject.Paper,
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Table, {
                    size: "small",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableHead, {
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                children: [
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                        children: t('settings.hotkeys.tool')
                                    }),
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                        children: t('settings.hotkeys.hotkey')
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableBody, {
                            children: tools.map((tool)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.TableRow, {
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                            children: tool.name
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.TableCell, {
                                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "body2",
                                                sx: {
                                                    fontFamily: 'monospace'
                                                },
                                                children: tool.key ? tool.key.toUpperCase() : '-'
                                            })
                                        })
                                    ]
                                }, tool.name))
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "caption",
                color: "text.secondary",
                sx: {
                    mt: 2,
                    display: 'block'
                },
                children: t('settings.hotkeys.note')
            })
        ]
    });
};
const PanSettings = ()=>{
    const panSettings = useUiStateStore((state)=>state.panSettings);
    const setPanSettings = useUiStateStore((state)=>state.actions.setPanSettings);
    const { t } = useTranslation();
    const handleToggle = (setting)=>{
        if ('boolean' == typeof panSettings[setting]) setPanSettings({
            ...panSettings,
            [setting]: !panSettings[setting]
        });
    };
    const handleSpeedChange = (value)=>{
        setPanSettings({
            ...panSettings,
            keyboardPanSpeed: value
        });
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        sx: {
            p: 2
        },
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "h6",
                gutterBottom: true,
                children: t('settings.pan.title')
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
                sx: {
                    p: 2,
                    mb: 2
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "subtitle2",
                        gutterBottom: true,
                        children: t('settings.pan.mousePanOptions')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: panSettings.emptyAreaClickPan,
                            onChange: ()=>handleToggle('emptyAreaClickPan')
                        }),
                        label: t('settings.pan.emptyAreaClickPan')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: !panSettings.middleClickPan,
                            onChange: ()=>handleToggle('middleClickPan')
                        }),
                        label: t('settings.pan.middleClickPan')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: !panSettings.rightClickPan,
                            onChange: ()=>handleToggle('rightClickPan')
                        }),
                        label: t('settings.pan.rightClickPan')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: !panSettings.ctrlClickPan,
                            onChange: ()=>handleToggle('ctrlClickPan')
                        }),
                        label: t('settings.pan.ctrlClickPan')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: !panSettings.altClickPan,
                            onChange: ()=>handleToggle('altClickPan')
                        }),
                        label: t('settings.pan.altClickPan')
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
                sx: {
                    p: 2
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "subtitle2",
                        gutterBottom: true,
                        children: t('settings.pan.keyboardPanOptions')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: panSettings.arrowKeysPan,
                            onChange: ()=>handleToggle('arrowKeysPan')
                        }),
                        label: t('settings.pan.arrowKeys')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: panSettings.wasdPan,
                            onChange: ()=>handleToggle('wasdPan')
                        }),
                        label: t('settings.pan.wasdKeys')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: panSettings.ijklPan,
                            onChange: ()=>handleToggle('ijklPan')
                        }),
                        label: t('settings.pan.ijklKeys')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {
                        sx: {
                            my: 2
                        }
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "subtitle2",
                        gutterBottom: true,
                        children: t('settings.pan.keyboardPanSpeed')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            px: 2
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                            value: panSettings.keyboardPanSpeed,
                            onChange: (_, value)=>handleSpeedChange(value),
                            min: 5,
                            max: 50,
                            step: 5,
                            marks: true,
                            valueLabelDisplay: "auto"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "caption",
                color: "text.secondary",
                sx: {
                    mt: 2,
                    display: 'block'
                },
                children: t('settings.pan.note')
            })
        ]
    });
};
const ZoomSettings = ()=>{
    const zoomSettings = useUiStateStore((state)=>state.zoomSettings);
    const setZoomSettings = useUiStateStore((state)=>state.actions.setZoomSettings);
    const locale = useLocale();
    const handleToggle = (setting)=>{
        setZoomSettings({
            ...zoomSettings,
            [setting]: !zoomSettings[setting]
        });
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "body2",
                color: "text.secondary",
                sx: {
                    mb: 2
                },
                children: locale.settings.zoom.description
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControl, {
                component: "fieldset",
                variant: "standard",
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormGroup, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                        control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                            checked: zoomSettings.zoomToCursor,
                            onChange: ()=>handleToggle('zoomToCursor')
                        }),
                        label: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "body1",
                                    children: locale.settings.zoom.zoomToCursor
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "caption",
                                    color: "text.secondary",
                                    children: locale.settings.zoom.zoomToCursorDesc
                                })
                            ]
                        })
                    })
                })
            })
        ]
    });
};
const LabelSettings = ()=>{
    const labelSettings = useUiStateStore((state)=>state.labelSettings);
    const setLabelSettings = useUiStateStore((state)=>state.actions.setLabelSettings);
    const handlePaddingChange = (_event, value)=>{
        setLabelSettings({
            ...labelSettings,
            expandButtonPadding: value
        });
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "body2",
                color: "text.secondary",
                sx: {
                    mb: 2
                },
                children: "Configure label display settings"
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "body1",
                        gutterBottom: true,
                        children: "Expand Button Padding"
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "caption",
                        color: "text.secondary",
                        sx: {
                            mb: 1,
                            display: 'block'
                        },
                        children: "Bottom padding when expand button is visible (prevents text overlap)"
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Slider, {
                        value: labelSettings.expandButtonPadding,
                        onChange: handlePaddingChange,
                        min: 0,
                        max: 8,
                        step: 0.5,
                        marks: true,
                        valueLabelDisplay: "auto",
                        sx: {
                            mt: 2
                        }
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                        variant: "caption",
                        color: "text.secondary",
                        children: [
                            "Current: ",
                            labelSettings.expandButtonPadding,
                            " theme units"
                        ]
                    })
                ]
            })
        ]
    });
};
const ConnectorSettings = ()=>{
    const connectorInteractionMode = useUiStateStore((state)=>state.connectorInteractionMode);
    const setConnectorInteractionMode = useUiStateStore((state)=>state.actions.setConnectorInteractionMode);
    const { t } = useTranslation();
    const handleChange = (event)=>{
        setConnectorInteractionMode(event.target.value);
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "h6",
                gutterBottom: true,
                children: t('settings.connector.title')
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Paper, {
                variant: "outlined",
                sx: {
                    p: 2,
                    mt: 2
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.FormControl, {
                    component: "fieldset",
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormLabel, {
                            component: "legend",
                            children: t('settings.connector.connectionMode')
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.RadioGroup, {
                            value: connectorInteractionMode,
                            onChange: handleChange,
                            sx: {
                                mt: 1
                            },
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                    value: "click",
                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Radio, {}),
                                    label: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                        children: [
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "body1",
                                                children: t('settings.connector.clickMode')
                                            }),
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "body2",
                                                color: "text.secondary",
                                                children: t('settings.connector.clickModeDesc')
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControlLabel, {
                                    value: "drag",
                                    control: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Radio, {}),
                                    label: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                        children: [
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "body1",
                                                children: t('settings.connector.dragMode')
                                            }),
                                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                variant: "body2",
                                                color: "text.secondary",
                                                children: t('settings.connector.dragModeDesc')
                                            })
                                        ]
                                    }),
                                    sx: {
                                        mt: 1
                                    }
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "body2",
                color: "text.secondary",
                sx: {
                    mt: 2
                },
                children: t('settings.connector.note')
            })
        ]
    });
};
const IconPackSettings = ({ lazyLoadingEnabled, onToggleLazyLoading, packInfo, enabledPacks, onTogglePack })=>{
    const { t } = useTranslation();
    const handleLazyLoadingChange = (event)=>{
        onToggleLazyLoading(event.target.checked);
    };
    const handlePackToggle = (packName)=>(event)=>{
            onTogglePack(packName, event.target.checked);
        };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "h6",
                gutterBottom: true,
                children: t('settings.iconPacks.title')
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Paper, {
                variant: "outlined",
                sx: {
                    p: 2,
                    mt: 2
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormControl, {
                    component: "fieldset",
                    fullWidth: true,
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        sx: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                children: [
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.FormLabel, {
                                        component: "legend",
                                        sx: {
                                            fontWeight: 600,
                                            mb: 0.5
                                        },
                                        children: t('settings.iconPacks.lazyLoading')
                                    }),
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                        variant: "body2",
                                        color: "text.secondary",
                                        children: t('settings.iconPacks.lazyLoadingDesc')
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Switch, {
                                checked: lazyLoadingEnabled,
                                onChange: handleLazyLoadingChange,
                                color: "primary"
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Paper, {
                variant: "outlined",
                sx: {
                    p: 2,
                    mt: 2,
                    bgcolor: 'action.hover'
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                    sx: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    },
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                            children: [
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "body1",
                                    sx: {
                                        fontWeight: 600
                                    },
                                    children: t('settings.iconPacks.coreIsoflow')
                                }),
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                    variant: "caption",
                                    color: "text.secondary",
                                    children: t('settings.iconPacks.alwaysEnabled')
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                            checked: true,
                            disabled: true
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    mt: 3
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "subtitle1",
                        gutterBottom: true,
                        sx: {
                            fontWeight: 600
                        },
                        children: t('settings.iconPacks.availablePacks')
                    }),
                    !lazyLoadingEnabled && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Alert, {
                        severity: "info",
                        sx: {
                            mb: 2
                        },
                        children: t('settings.iconPacks.lazyLoadingDisabledNote')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1
                        },
                        children: packInfo.map((pack)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Paper, {
                                variant: "outlined",
                                sx: {
                                    p: 2
                                },
                                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                    sx: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                            sx: {
                                                flex: 1
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                    variant: "body1",
                                                    sx: {
                                                        fontWeight: 500
                                                    },
                                                    children: pack.displayName
                                                }),
                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                                                    sx: {
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 1,
                                                        mt: 0.5
                                                    },
                                                    children: [
                                                        pack.loading && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                                                            children: [
                                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.CircularProgress, {
                                                                    size: 14
                                                                }),
                                                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                                    variant: "caption",
                                                                    color: "text.secondary",
                                                                    children: t('settings.iconPacks.loading')
                                                                })
                                                            ]
                                                        }),
                                                        pack.loaded && !pack.loading && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                                                            variant: "caption",
                                                            color: "success.main",
                                                            children: [
                                                                t('settings.iconPacks.loaded'),
                                                                " • ",
                                                                t('settings.iconPacks.iconCount').replace('{count}', String(pack.iconCount))
                                                            ]
                                                        }),
                                                        pack.error && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                            variant: "caption",
                                                            color: "error",
                                                            children: pack.error
                                                        }),
                                                        !pack.loaded && !pack.loading && !pack.error && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                                            variant: "caption",
                                                            color: "text.secondary",
                                                            children: t('settings.iconPacks.notLoaded')
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Checkbox, {
                                            checked: enabledPacks.includes(pack.name) || !lazyLoadingEnabled,
                                            onChange: handlePackToggle(pack.name),
                                            disabled: !lazyLoadingEnabled || pack.loading
                                        })
                                    ]
                                })
                            }, pack.name))
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Divider, {
                sx: {
                    my: 3
                }
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                variant: "body2",
                color: "text.secondary",
                children: t('settings.iconPacks.note')
            })
        ]
    });
};
const SettingsDialog = ({ iconPackManager })=>{
    const dialog = useUiStateStore((state)=>state.dialog);
    const setDialog = useUiStateStore((state)=>state.actions.setDialog);
    const [tabValue, setTabValue] = (0, external_react_namespaceObject.useState)(0);
    const { t } = useTranslation();
    const isOpen = 'SETTINGS' === dialog;
    const handleClose = ()=>{
        setDialog(null);
    };
    const handleTabChange = (event, newValue)=>{
        setTabValue(newValue);
    };
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Dialog, {
        open: isOpen,
        onClose: handleClose,
        maxWidth: "md",
        fullWidth: true,
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.DialogTitle, {
                children: [
                    "Settings",
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                        "aria-label": "close",
                        onClick: handleClose,
                        sx: {
                            position: 'absolute',
                            right: 8,
                            top: 8,
                            color: (theme)=>theme.palette.grey[500]
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {})
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.DialogContent, {
                dividers: true,
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Tabs, {
                        value: tabValue,
                        onChange: handleTabChange,
                        sx: {
                            borderBottom: 1,
                            borderColor: 'divider'
                        },
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: t('settings.hotkeys.title')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: t('settings.pan.title')
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: "Zoom"
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: "Labels"
                            }),
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: t('settings.connector.title')
                            }),
                            iconPackManager && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Tab, {
                                label: t('settings.iconPacks.title')
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                        sx: {
                            mt: 2
                        },
                        children: [
                            0 === tabValue && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(HotkeySettings, {}),
                            1 === tabValue && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(PanSettings, {}),
                            2 === tabValue && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ZoomSettings, {}),
                            3 === tabValue && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LabelSettings, {}),
                            4 === tabValue && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorSettings, {}),
                            5 === tabValue && iconPackManager && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(IconPackSettings, {
                                lazyLoadingEnabled: iconPackManager.lazyLoadingEnabled,
                                onToggleLazyLoading: iconPackManager.onToggleLazyLoading,
                                packInfo: iconPackManager.packInfo,
                                enabledPacks: iconPackManager.enabledPacks,
                                onTogglePack: iconPackManager.onTogglePack
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.DialogActions, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Button, {
                    onClick: handleClose,
                    children: "Close"
                })
            })
        ]
    });
};
const STORAGE_KEY = 'fossflow_connector_hint_dismissed';
const ConnectorHintTooltip = ({ toolMenuRef })=>{
    const { t } = useTranslation('connectorHintTooltip');
    const theme = (0, material_namespaceObject.useTheme)();
    const connectorInteractionMode = useUiStateStore((state)=>state.connectorInteractionMode);
    const mode = useUiStateStore((state)=>state.mode);
    const [isDismissed, setIsDismissed] = (0, external_react_namespaceObject.useState)(true);
    const [position, setPosition] = (0, external_react_namespaceObject.useState)({
        top: 16,
        right: 16
    });
    (0, external_react_namespaceObject.useEffect)(()=>{
        const dismissed = localStorage.getItem(STORAGE_KEY);
        if ('true' !== dismissed) setIsDismissed(false);
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (toolMenuRef?.current) {
            const toolMenuRect = toolMenuRef.current.getBoundingClientRect();
            setPosition({
                top: toolMenuRect.bottom + 16,
                right: 16
            });
        } else {
            const appPadding = theme.customVars?.appPadding || {
                x: 16,
                y: 16
            };
            setPosition({
                top: appPadding.y + 500,
                right: appPadding.x
            });
        }
    }, [
        toolMenuRef,
        theme
    ]);
    const handleDismiss = ()=>{
        setIsDismissed(true);
        localStorage.setItem(STORAGE_KEY, 'true');
    };
    if (isDismissed) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'fixed',
            top: position.top,
            right: position.right,
            zIndex: 1300,
            maxWidth: 320
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
            elevation: 4,
            sx: {
                p: 2,
                pr: 5,
                backgroundColor: 'background.paper',
                borderLeft: '4px solid',
                borderLeftColor: 'primary.main'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    size: "small",
                    onClick: handleDismiss,
                    sx: {
                        position: 'absolute',
                        right: 4,
                        top: 4
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {
                        fontSize: "small"
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "subtitle2",
                    gutterBottom: true,
                    sx: {
                        fontWeight: 600
                    },
                    children: 'click' === connectorInteractionMode ? t('tipCreatingConnectors') : t('tipConnectorTools')
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    sx: {
                        mb: 1
                    },
                    children: 'click' === connectorInteractionMode ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('clickInstructionStart')
                            }),
                            " ",
                            t('clickInstructionMiddle'),
                            " ",
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('clickInstructionStart')
                            }),
                            " ",
                            t('clickInstructionEnd'),
                            'CONNECTOR' === mode.type && mode.isConnecting && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                                component: "span",
                                sx: {
                                    display: 'block',
                                    mt: 1,
                                    color: 'primary.main'
                                },
                                children: t('nowClickTarget')
                            })
                        ]
                    }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('dragStart')
                            }),
                            " ",
                            t('dragEnd')
                        ]
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    children: [
                        t('rerouteStart'),
                        " ",
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                            children: t('rerouteMiddle')
                        }),
                        " ",
                        t('rerouteEnd')
                    ]
                })
            ]
        })
    });
};
const ConnectorEmptySpaceTooltip = ()=>{
    const { t } = useTranslation('connectorEmptySpaceTooltip');
    const [showTooltip, setShowTooltip] = (0, external_react_namespaceObject.useState)(false);
    const [tooltipPosition, setTooltipPosition] = (0, external_react_namespaceObject.useState)({
        x: 0,
        y: 0
    });
    const mode = useUiStateStore((state)=>state.mode);
    const mouse = useUiStateStore((state)=>state.mouse);
    const { connectors } = useScene();
    const previousModeRef = (0, external_react_namespaceObject.useRef)(mode);
    const shownForConnectorRef = (0, external_react_namespaceObject.useRef)(null);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const previousMode = previousModeRef.current;
        if ('CONNECTOR' === mode.type && 'CONNECTOR' === previousMode.type && previousMode.isConnecting && !mode.isConnecting && !mode.id) {
            const latestConnector = connectors[connectors.length - 1];
            if (latestConnector && latestConnector.id !== shownForConnectorRef.current) {
                const hasEmptySpaceConnection = latestConnector.anchors.some((anchor)=>anchor.ref.tile && !anchor.ref.item);
                if (hasEmptySpaceConnection) {
                    setTooltipPosition({
                        x: mouse.position.screen.x,
                        y: mouse.position.screen.y
                    });
                    setShowTooltip(true);
                    shownForConnectorRef.current = latestConnector.id;
                    const timer = setTimeout(()=>{
                        setShowTooltip(false);
                    }, 12000);
                    return ()=>clearTimeout(timer);
                }
            }
        }
        if ('CONNECTOR' !== mode.type) setShowTooltip(false);
        previousModeRef.current = mode;
    }, [
        mode,
        connectors,
        mouse.position.screen
    ]);
    if (!showTooltip) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Fade, {
        in: showTooltip,
        timeout: 300,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            sx: {
                position: 'fixed',
                left: Math.min(tooltipPosition.x + 20, window.innerWidth - 350),
                top: Math.min(tooltipPosition.y - 60, window.innerHeight - 100),
                zIndex: 1400,
                pointerEvents: 'none'
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Paper, {
                elevation: 4,
                sx: {
                    p: 2,
                    maxWidth: 320,
                    backgroundColor: 'background.paper',
                    borderLeft: '4px solid',
                    borderLeftColor: 'info.main'
                },
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                    variant: "body2",
                    children: [
                        t('message'),
                        " ",
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                            children: t('instruction')
                        })
                    ]
                })
            })
        })
    });
};
const ConnectorRerouteTooltip_STORAGE_KEY = 'fossflow_connector_reroute_hint_dismissed';
const ConnectorRerouteTooltip = ()=>{
    const { t } = useTranslation('connectorRerouteTooltip');
    const [showTooltip, setShowTooltip] = (0, external_react_namespaceObject.useState)(false);
    const [tooltipPosition, setTooltipPosition] = (0, external_react_namespaceObject.useState)({
        x: 0,
        y: 0
    });
    const mode = useUiStateStore((state)=>state.mode);
    const mouse = useUiStateStore((state)=>state.mouse);
    const { connectors } = useScene();
    const previousModeRef = (0, external_react_namespaceObject.useRef)(mode);
    const shownForConnectorRef = (0, external_react_namespaceObject.useRef)(null);
    const [isDismissed, setIsDismissed] = (0, external_react_namespaceObject.useState)(true);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const dismissed = localStorage.getItem(ConnectorRerouteTooltip_STORAGE_KEY);
        if ('true' !== dismissed) setIsDismissed(false);
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (isDismissed) return;
        const previousMode = previousModeRef.current;
        if ('CONNECTOR' === mode.type && 'CONNECTOR' === previousMode.type && previousMode.isConnecting && !mode.isConnecting && !mode.id) {
            const latestConnector = connectors[connectors.length - 1];
            if (latestConnector && latestConnector.id !== shownForConnectorRef.current) {
                setTooltipPosition({
                    x: mouse.position.screen.x,
                    y: mouse.position.screen.y
                });
                setShowTooltip(true);
                shownForConnectorRef.current = latestConnector.id;
                const timer = setTimeout(()=>{
                    setShowTooltip(false);
                }, 15000);
                return ()=>clearTimeout(timer);
            }
        }
        if ('CONNECTOR' !== mode.type) setShowTooltip(false);
        previousModeRef.current = mode;
    }, [
        mode,
        connectors,
        mouse.position.screen,
        isDismissed
    ]);
    const handleDismiss = ()=>{
        setShowTooltip(false);
        setIsDismissed(true);
        localStorage.setItem(ConnectorRerouteTooltip_STORAGE_KEY, 'true');
    };
    if (!showTooltip || isDismissed) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Fade, {
        in: showTooltip,
        timeout: 300,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
            sx: {
                position: 'fixed',
                left: Math.min(tooltipPosition.x + 20, window.innerWidth - 370),
                top: Math.min(tooltipPosition.y - 80, window.innerHeight - 120),
                zIndex: 1400,
                maxWidth: 340
            },
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
                elevation: 4,
                sx: {
                    p: 2,
                    pr: 5,
                    backgroundColor: 'background.paper',
                    borderLeft: '4px solid',
                    borderLeftColor: 'success.main'
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                        size: "small",
                        onClick: handleDismiss,
                        sx: {
                            position: 'absolute',
                            right: 4,
                            top: 4
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {
                            fontSize: "small"
                        })
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "subtitle2",
                        gutterBottom: true,
                        sx: {
                            fontWeight: 600
                        },
                        children: t('title')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                        variant: "body2",
                        color: "text.secondary",
                        sx: {
                            mb: 1
                        },
                        children: t('instructionStart')
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                        variant: "body2",
                        color: "text.secondary",
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('instructionSelect')
                            }),
                            " ",
                            t('instructionMiddle'),
                            " ",
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('instructionClick')
                            }),
                            " ",
                            t('instructionAnd'),
                            " ",
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('instructionDrag')
                            }),
                            " ",
                            t('instructionEnd')
                        ]
                    })
                ]
            })
        })
    });
};
const ImportHintTooltip_STORAGE_KEY = 'fossflow_import_hint_dismissed';
const ImportHintTooltip = ()=>{
    const { t } = useTranslation('importHintTooltip');
    const [isDismissed, setIsDismissed] = (0, external_react_namespaceObject.useState)(true);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const dismissed = localStorage.getItem(ImportHintTooltip_STORAGE_KEY);
        if ('true' !== dismissed) setIsDismissed(false);
    }, []);
    const handleDismiss = ()=>{
        setIsDismissed(true);
        localStorage.setItem(ImportHintTooltip_STORAGE_KEY, 'true');
    };
    if (isDismissed) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'fixed',
            top: 90,
            left: 16,
            zIndex: 1300,
            maxWidth: 280
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
            elevation: 4,
            sx: {
                p: 2,
                pr: 5,
                backgroundColor: 'background.paper',
                borderLeft: '4px solid',
                borderLeftColor: 'info.main'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    size: "small",
                    onClick: handleDismiss,
                    sx: {
                        position: 'absolute',
                        right: 4,
                        top: 4
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {
                        fontSize: "small"
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                    sx: {
                        display: 'flex',
                        alignItems: 'center',
                        mb: 1
                    },
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.FolderOpen, {
                            sx: {
                                mr: 1,
                                color: 'info.main'
                            }
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                            variant: "subtitle2",
                            sx: {
                                fontWeight: 600
                            },
                            children: t('title')
                        })
                    ]
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    children: [
                        t('instructionStart'),
                        " ",
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                            children: t('menuButton')
                        }),
                        " ",
                        t('instructionMiddle'),
                        " ",
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                            children: t('openButton')
                        }),
                        " ",
                        t('instructionEnd')
                    ]
                })
            ]
        })
    });
};
const LassoHintTooltip_STORAGE_KEY = 'fossflow_lasso_hint_dismissed';
const LassoHintTooltip = ({ toolMenuRef })=>{
    const { t } = useTranslation('lassoHintTooltip');
    const theme = (0, material_namespaceObject.useTheme)();
    const mode = useUiStateStore((state)=>state.mode);
    const [isDismissed, setIsDismissed] = (0, external_react_namespaceObject.useState)(true);
    const [position, setPosition] = (0, external_react_namespaceObject.useState)({
        top: 16,
        right: 16
    });
    (0, external_react_namespaceObject.useEffect)(()=>{
        const dismissed = localStorage.getItem(LassoHintTooltip_STORAGE_KEY);
        if ('true' !== dismissed) setIsDismissed(false);
    }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (toolMenuRef?.current) {
            const toolMenuRect = toolMenuRef.current.getBoundingClientRect();
            setPosition({
                top: toolMenuRect.bottom + 16,
                right: 16
            });
        } else {
            const appPadding = theme.customVars?.appPadding || {
                x: 16,
                y: 16
            };
            setPosition({
                top: appPadding.y + 500,
                right: appPadding.x
            });
        }
    }, [
        toolMenuRef,
        theme
    ]);
    const handleDismiss = ()=>{
        setIsDismissed(true);
        localStorage.setItem(LassoHintTooltip_STORAGE_KEY, 'true');
    };
    if (isDismissed || 'LASSO' !== mode.type && 'FREEHAND_LASSO' !== mode.type) return null;
    const isFreehandMode = 'FREEHAND_LASSO' === mode.type;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'fixed',
            top: position.top,
            right: position.right,
            zIndex: 1300,
            maxWidth: 320
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
            elevation: 4,
            sx: {
                p: 2,
                pr: 5,
                backgroundColor: 'background.paper',
                borderLeft: '4px solid',
                borderLeftColor: 'primary.main'
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    size: "small",
                    onClick: handleDismiss,
                    sx: {
                        position: 'absolute',
                        right: 4,
                        top: 4
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {
                        fontSize: "small"
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "subtitle2",
                    gutterBottom: true,
                    sx: {
                        fontWeight: 600
                    },
                    children: isFreehandMode ? t('tipFreehandLasso') : t('tipLasso')
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    sx: {
                        mb: 1
                    },
                    children: isFreehandMode ? /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('freehandDragStart')
                            }),
                            " ",
                            t('freehandDragMiddle'),
                            " ",
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('freehandDragEnd')
                            }),
                            " ",
                            t('freehandComplete')
                        ]
                    }) : /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
                        children: [
                            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                children: t('lassoDragStart')
                            }),
                            " ",
                            t('lassoDragEnd')
                        ]
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    children: [
                        t('moveStart'),
                        " ",
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                            children: t('moveMiddle')
                        }),
                        " ",
                        t('moveEnd')
                    ]
                })
            ]
        })
    });
};
const LazyLoadingWelcomeNotification_STORAGE_KEY = 'fossflow-lazy-loading-welcome-dismissed';
const LazyLoadingWelcomeNotification = ()=>{
    const { t } = useTranslation('lazyLoadingWelcome');
    const theme = (0, material_namespaceObject.useTheme)();
    const [isDismissed, setIsDismissed] = (0, external_react_namespaceObject.useState)(true);
    (0, external_react_namespaceObject.useEffect)(()=>{
        const dismissed = localStorage.getItem(LazyLoadingWelcomeNotification_STORAGE_KEY);
        if ('true' !== dismissed) setIsDismissed(false);
    }, []);
    const handleDismiss = ()=>{
        setIsDismissed(true);
        localStorage.setItem(LazyLoadingWelcomeNotification_STORAGE_KEY, 'true');
    };
    if (isDismissed) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
        sx: {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1400,
            maxWidth: 600,
            width: '90%'
        },
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Paper, {
            elevation: 8,
            sx: {
                p: 3,
                pr: 5,
                backgroundColor: 'background.paper',
                borderLeft: '6px solid',
                borderLeftColor: 'primary.main',
                boxShadow: theme.shadows[20]
            },
            children: [
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.IconButton, {
                    size: "small",
                    onClick: handleDismiss,
                    sx: {
                        position: 'absolute',
                        right: 8,
                        top: 8
                    },
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Close, {
                        fontSize: "small"
                    })
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "h5",
                    gutterBottom: true,
                    sx: {
                        fontWeight: 700,
                        mb: 2
                    },
                    children: t('title')
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body1",
                    sx: {
                        mb: 2,
                        lineHeight: 1.6
                    },
                    children: t('message')
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                    sx: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 2,
                        p: 1.5,
                        bgcolor: 'action.hover',
                        borderRadius: 1
                    },
                    children: [
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.Menu, {
                            sx: {
                                color: 'primary.main'
                            }
                        }),
                        /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Typography, {
                            variant: "body2",
                            sx: {
                                fontWeight: 500
                            },
                            children: [
                                t('configPath'),
                                " ",
                                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)("strong", {
                                    children: t('configPath2')
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    color: "text.secondary",
                    sx: {
                        mb: 1
                    },
                    children: t('canDisable')
                }),
                /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                    variant: "body2",
                    sx: {
                        fontStyle: 'italic',
                        fontWeight: 600,
                        mt: 2,
                        textAlign: 'right'
                    },
                    children: t('signature')
                })
            ]
        })
    });
};
const EDITOR_MODE_MAPPING = {
    [EditorModeEnum.EDITABLE]: [
        'ITEM_CONTROLS',
        'ZOOM_CONTROLS',
        'TOOL_MENU',
        'MAIN_MENU',
        'VIEW_TITLE'
    ],
    [EditorModeEnum.EXPLORABLE_READONLY]: [
        'ZOOM_CONTROLS',
        'VIEW_TITLE'
    ],
    [EditorModeEnum.NON_INTERACTIVE]: []
};
const getEditorModeMapping = (editorMode)=>{
    const availableUiFeatures = EDITOR_MODE_MAPPING[editorMode];
    return availableUiFeatures;
};
const UiOverlay = ()=>{
    const theme = (0, material_namespaceObject.useTheme)();
    const contextMenuAnchorRef = (0, external_react_namespaceObject.useRef)(null);
    const toolMenuRef = (0, external_react_namespaceObject.useRef)(null);
    const { appPadding } = theme.customVars;
    const spacing = (0, external_react_namespaceObject.useCallback)((multiplier)=>parseInt(theme.spacing(multiplier), 10), [
        theme
    ]);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const enableDebugTools = useUiStateStore((state)=>state.enableDebugTools);
    const mode = useUiStateStore((state)=>state.mode);
    const mouse = useUiStateStore((state)=>state.mouse);
    const dialog = useUiStateStore((state)=>state.dialog);
    const itemControls = useUiStateStore((state)=>state.itemControls);
    const { currentView } = useScene();
    const editorMode = useUiStateStore((state)=>state.editorMode);
    const availableTools = (0, external_react_namespaceObject.useMemo)(()=>getEditorModeMapping(editorMode), [
        editorMode
    ]);
    const rendererEl = useUiStateStore((state)=>state.rendererEl);
    const title = useModelStore((state)=>state.title);
    const iconPackManager = useUiStateStore((state)=>state.iconPackManager);
    const contextMenu = useUiStateStore((state)=>state.contextMenu);
    const { size: rendererSize } = useResizeObserver(rendererEl);
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    position: 'absolute',
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0
                },
                children: [
                    availableTools.includes('ITEM_CONTROLS') && itemControls && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                        sx: {
                            position: 'absolute',
                            width: '360px',
                            overflowY: 'scroll',
                            '&::-webkit-scrollbar': {
                                display: 'none'
                            }
                        },
                        style: {
                            left: appPadding.x,
                            top: 2 * appPadding.y + spacing(2),
                            maxHeight: rendererSize.height - 6 * appPadding.y
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ItemControlsManager, {})
                    }),
                    availableTools.includes('TOOL_MENU') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        ref: toolMenuRef,
                        sx: {
                            position: 'absolute',
                            transform: 'translateX(-100%)'
                        },
                        style: {
                            left: rendererSize.width - appPadding.x,
                            top: appPadding.y
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ToolMenu, {})
                    }),
                    availableTools.includes('ZOOM_CONTROLS') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            position: 'absolute',
                            transformOrigin: 'bottom left'
                        },
                        style: {
                            top: rendererSize.height - 2 * appPadding.y,
                            left: appPadding.x
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ZoomControls, {})
                    }),
                    availableTools.includes('MAIN_MENU') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            position: 'absolute'
                        },
                        style: {
                            top: appPadding.y,
                            left: appPadding.x
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(MainMenu, {})
                    }),
                    availableTools.includes('VIEW_TITLE') && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        sx: {
                            position: 'absolute',
                            display: 'flex',
                            justifyContent: 'center',
                            transform: 'translateX(-50%)',
                            pointerEvents: 'none'
                        },
                        style: {
                            left: rendererSize.width / 2,
                            top: rendererSize.height - 2 * appPadding.y,
                            width: rendererSize.width - 500,
                            height: appPadding.y
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                            sx: {
                                display: 'inline-flex',
                                px: 2,
                                alignItems: 'center',
                                height: '100%'
                            },
                            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Stack, {
                                direction: "row",
                                alignItems: "center",
                                children: [
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                        fontWeight: 600,
                                        color: "text.secondary",
                                        children: title
                                    }),
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(icons_material_namespaceObject.ChevronRight, {}),
                                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Typography, {
                                        fontWeight: 600,
                                        color: "text.secondary",
                                        children: currentView.name
                                    })
                                ]
                            })
                        })
                    }),
                    enableDebugTools && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiElement, {
                        sx: {
                            position: 'absolute',
                            width: 350,
                            transform: 'translateY(-100%)'
                        },
                        style: {
                            maxWidth: `calc(${rendererSize.width} - ${2 * appPadding.x}px)`,
                            left: appPadding.x,
                            top: rendererSize.height - 2 * appPadding.y - spacing(1)
                        },
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DebugUtils, {})
                    })
                ]
            }),
            'PLACE_ICON' === mode.type && mode.id && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneLayer, {
                disableAnimation: true,
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(DragAndDrop, {
                    iconId: mode.id,
                    tile: mouse.position.tile
                })
            }),
            dialog === DialogTypeEnum.EXPORT_IMAGE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ExportImageDialog, {
                onClose: ()=>uiStateActions.setDialog(null)
            }),
            dialog === DialogTypeEnum.HELP && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(HelpDialog, {}),
            dialog === DialogTypeEnum.SETTINGS && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SettingsDialog, {
                iconPackManager: iconPackManager || void 0
            }),
            editorMode === EditorModeEnum.EDITABLE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorHintTooltip, {
                toolMenuRef: toolMenuRef
            }),
            editorMode === EditorModeEnum.EDITABLE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorEmptySpaceTooltip, {}),
            editorMode === EditorModeEnum.EDITABLE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ConnectorRerouteTooltip, {}),
            editorMode === EditorModeEnum.EDITABLE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ImportHintTooltip, {}),
            editorMode === EditorModeEnum.EDITABLE && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LassoHintTooltip, {
                toolMenuRef: toolMenuRef
            }),
            iconPackManager && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LazyLoadingWelcomeNotification, {}),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(SceneLayer, {
                children: [
                    contextMenu && /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(material_namespaceObject.Box, {
                        ref: contextMenuAnchorRef,
                        sx: {
                            position: 'absolute',
                            left: getTilePosition({
                                tile: contextMenu.tile
                            }).x,
                            top: getTilePosition({
                                tile: contextMenu.tile
                            }).y
                        }
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ContextMenuManager, {
                        anchorEl: contextMenu && "EMPTY" === contextMenu.type ? contextMenuAnchorRef.current : null
                    })
                ]
            })
        ]
    });
};
const App = ({ initialData, mainMenuOptions = MAIN_MENU_OPTIONS, width = '100%', height = '100%', onModelUpdated, enableDebugTools = false, editorMode = 'EDITABLE', renderer, locale = en_US, iconPackManager })=>{
    const uiStateActions = useUiStateStore((state)=>state.actions);
    const initialDataManager = useInitialDataManager();
    const model = useModelStore((state)=>modelFromModelStore(state));
    const { load } = initialDataManager;
    (0, external_react_namespaceObject.useEffect)(()=>{
        load({
            ...INITIAL_DATA,
            ...initialData
        });
    }, [
        initialData,
        load
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        uiStateActions.setEditorMode(editorMode);
        uiStateActions.setMainMenuOptions(mainMenuOptions);
    }, [
        editorMode,
        uiStateActions,
        mainMenuOptions
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>()=>{
            setWindowCursor('default');
        }, []);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (!initialDataManager.isReady || !onModelUpdated) return;
        onModelUpdated(model);
    }, [
        model,
        initialDataManager.isReady,
        onModelUpdated
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        uiStateActions.setEnableDebugTools(enableDebugTools);
    }, [
        enableDebugTools,
        uiStateActions
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        if (renderer?.expandLabels !== void 0) uiStateActions.setExpandLabels(renderer.expandLabels);
    }, [
        renderer?.expandLabels,
        uiStateActions
    ]);
    (0, external_react_namespaceObject.useEffect)(()=>{
        uiStateActions.setIconPackManager(iconPackManager || null);
    }, [
        iconPackManager,
        uiStateActions
    ]);
    if (!initialDataManager.isReady) return null;
    return /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(jsx_runtime_namespaceObject.Fragment, {
        children: [
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(GlobalStyles, {}),
            /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsxs)(material_namespaceObject.Box, {
                sx: {
                    width,
                    height,
                    position: 'relative',
                    overflow: 'hidden',
                    transform: 'translateZ(0)'
                },
                children: [
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(Renderer, {
                        ...renderer
                    }),
                    /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiOverlay, {})
                ]
            })
        ]
    });
};
const Isoflow = (props)=>/*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(styles_namespaceObject.ThemeProvider, {
        theme: theme_theme,
        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(LocaleProvider, {
            locale: props.locale || en_US,
            children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(ModelProvider, {
                children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(SceneProvider, {
                    children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(UiStateProvider, {
                        children: /*#__PURE__*/ (0, jsx_runtime_namespaceObject.jsx)(App, {
                            ...props
                        })
                    })
                })
            })
        })
    });
const useIsoflow = ()=>{
    const rendererEl = useUiStateStore((state)=>state.rendererEl);
    const ModelActions = useModelStore((state)=>state.actions);
    const uiStateActions = useUiStateStore((state)=>state.actions);
    return {
        Model: ModelActions,
        uiState: uiStateActions,
        rendererEl
    };
};
const src_Isoflow = Isoflow;
const zh_CN_locale = {
    common: {
        exampleText: "这是一段示例文本"
    },
    mainMenu: {
        undo: "撤销",
        redo: "重做",
        open: "打开",
        exportJson: "导出为 JSON",
        exportCompactJson: "导出为紧凑 JSON",
        exportImage: "导出为图片",
        clearCanvas: "清空画布",
        settings: "设置",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "键盘快捷键和帮助",
        close: "关闭",
        keyboardShortcuts: "键盘快捷键",
        mouseInteractions: "鼠标交互",
        action: "操作",
        shortcut: "快捷键",
        method: "方法",
        description: "描述",
        note: "注意：",
        noteContent: "在输入框、文本区域或可编辑内容元素中键入时，键盘快捷键会被禁用，以防止冲突。",
        undoAction: "撤销",
        undoDescription: "撤销上一个操作",
        redoAction: "重做",
        redoDescription: "重做上一个撤销的操作",
        redoAltAction: "重做（备选）",
        redoAltDescription: "备选重做快捷键",
        helpAction: "帮助",
        helpDescription: "打开包含键盘快捷键的帮助对话框",
        zoomInAction: "放大",
        zoomInShortcut: "鼠标滚轮向上",
        zoomInDescription: "放大画布",
        zoomOutAction: "缩小",
        zoomOutShortcut: "鼠标滚轮向下",
        zoomOutDescription: "缩小画布",
        panCanvasAction: "平移画布",
        panCanvasShortcut: "左键拖拽",
        panCanvasDescription: "在平移模式下移动画布",
        contextMenuAction: "上下文菜单",
        contextMenuShortcut: "右键点击",
        contextMenuDescription: "为项目或空白区域打开上下文菜单",
        selectToolAction: "选择工具",
        selectToolShortcut: "点击选择按钮",
        selectToolDescription: "切换到选择模式",
        panToolAction: "平移工具",
        panToolShortcut: "点击平移按钮",
        panToolDescription: "切换到平移模式以移动画布",
        addItemAction: "添加项目",
        addItemShortcut: "点击添加项目按钮",
        addItemDescription: "打开图标选择器以添加新项目",
        drawRectangleAction: "绘制矩形",
        drawRectangleShortcut: "点击矩形按钮",
        drawRectangleDescription: "切换到矩形绘制模式",
        createConnectorAction: "创建连接器",
        createConnectorShortcut: "点击连接器按钮",
        createConnectorDescription: "切换到连接器模式",
        addTextAction: "添加文本",
        addTextShortcut: "点击文本按钮",
        addTextDescription: "创建新的文本框"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "提示：创建连接器",
        tipConnectorTools: "提示：连接器工具",
        clickInstructionStart: "点击",
        clickInstructionMiddle: "第一个节点或点，然后",
        clickInstructionEnd: "第二个节点或点来创建连接。",
        nowClickTarget: "现在点击目标以完成连接。",
        dragStart: "拖拽",
        dragEnd: "从第一个节点到第二个节点来创建连接。",
        rerouteStart: "要重新规划连接器线路，请",
        rerouteMiddle: "左键点击",
        rerouteEnd: "连接器线上的任何点并拖拽以创建或移动锚点。"
    },
    lassoHintTooltip: {
        tipLasso: "提示：套索选择",
        tipFreehandLasso: "提示：自由套索选择",
        lassoDragStart: "点击并拖拽",
        lassoDragEnd: "以绘制矩形选择框来选中您想选择的项目。",
        freehandDragStart: "点击并拖拽",
        freehandDragMiddle: "以绘制",
        freehandDragEnd: "自由形状",
        freehandComplete: "围绕项目。释放以选择形状内的所有项目。",
        moveStart: "选择后，",
        moveMiddle: "在选择区域内点击",
        moveEnd: "并拖拽以一起移动所有选中的项目。"
    },
    importHintTooltip: {
        title: "导入图表",
        instructionStart: "要导入图表，请点击左上角的",
        menuButton: "菜单按钮",
        instructionMiddle: "（☰），然后选择",
        openButton: "\"打开\"",
        instructionEnd: "来加载您的图表文件。"
    },
    connectorRerouteTooltip: {
        title: "提示：重新规划连接器路径",
        instructionStart: "连接器放置后，您可以随意重新规划路径。",
        instructionSelect: "先选择连接器",
        instructionMiddle: "，然后",
        instructionClick: "点击连接器路径",
        instructionAnd: "并",
        instructionDrag: "拖拽",
        instructionEnd: "即可更改！"
    },
    connectorEmptySpaceTooltip: {
        message: "要将此连接器连接到节点，",
        instruction: "左键单击连接器末端并将其拖动到所需节点。"
    },
    settings: {
        zoom: {
            description: "配置使用鼠标滚轮时的缩放行为。",
            zoomToCursor: "光标缩放",
            zoomToCursorDesc: "启用时，以鼠标光标位置为中心进行缩放。禁用时，以画布中心进行缩放。"
        },
        hotkeys: {
            title: "快捷键设置",
            profile: "快捷键配置",
            profileQwerty: "QWERTY（Q、W、E、R、T、Y）",
            profileSmnrct: "SMNRCT（S、M、N、R、C、T）",
            profileNone: "无快捷键",
            tool: "工具",
            hotkey: "快捷键",
            toolSelect: "选择",
            toolPan: "平移",
            toolAddItem: "添加项目",
            toolRectangle: "矩形",
            toolConnector: "连接器",
            toolText: "文本",
            note: "注意：在文本输入框中输入时快捷键不生效"
        },
        pan: {
            title: "平移设置",
            mousePanOptions: "鼠标平移选项",
            emptyAreaClickPan: "点击并拖拽空白区域",
            middleClickPan: "中键点击并拖拽",
            rightClickPan: "右键点击并拖拽",
            ctrlClickPan: "Ctrl + 点击并拖拽",
            altClickPan: "Alt + 点击并拖拽",
            keyboardPanOptions: "键盘平移选项",
            arrowKeys: "方向键",
            wasdKeys: "WASD 键",
            ijklKeys: "IJKL 键",
            keyboardPanSpeed: "键盘平移速度",
            note: "注意：平移选项可与专用的平移工具一起使用"
        },
        connector: {
            title: "连接器设置",
            connectionMode: "连接创建模式",
            clickMode: "点击模式（推荐）",
            clickModeDesc: "先点击第一个节点，然后点击第二个节点来创建连接",
            dragMode: "拖拽模式",
            dragModeDesc: "从第一个节点点击并拖拽到第二个节点",
            note: "注意：您可以随时更改此设置。所选模式将在连接器工具激活时使用。"
        },
        iconPacks: {
            title: "图标包管理",
            lazyLoading: "启用延迟加载",
            lazyLoadingDesc: "按需加载图标包以加快启动速度",
            availablePacks: "可用图标包",
            coreIsoflow: "核心 Isoflow（始终加载）",
            alwaysEnabled: "始终启用",
            awsPack: "AWS 图标",
            gcpPack: "Google Cloud 图标",
            azurePack: "Azure 图标",
            kubernetesPack: "Kubernetes 图标",
            loading: "加载中...",
            loaded: "已加载",
            notLoaded: "未加载",
            iconCount: "{count} 个图标",
            lazyLoadingDisabledNote: "延迟加载已禁用。所有图标包将在启动时加载。",
            note: "可以根据需要启用或禁用图标包。禁用的图标包将减少内存使用并提高性能。"
        }
    },
    lazyLoadingWelcome: {
        title: "新功能：延迟加载！",
        message: "嘿！应大家的要求，我们实现了图标的延迟加载功能，现在如果您想启用非标准图标包，可以在「配置」部分中启用它们。",
        configPath: "点击左上角的汉堡菜单图标",
        configPath2: "以访问配置。",
        canDisable: "如果您愿意，可以禁用此行为。",
        signature: "-Stan"
    }
};
const zh_CN = zh_CN_locale;
const es_ES_locale = {
    common: {
        exampleText: "Este es un texto de ejemplo"
    },
    mainMenu: {
        undo: "Deshacer",
        redo: "Rehacer",
        open: "Abrir",
        exportJson: "Exportar como JSON",
        exportCompactJson: "Exportar como JSON compacto",
        exportImage: "Exportar como imagen",
        clearCanvas: "Limpiar el lienzo",
        settings: "Configuración",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Atajos de teclado y ayuda",
        close: "Cerrar",
        keyboardShortcuts: "Atajos de teclado",
        mouseInteractions: "Interacciones del ratón",
        action: "Acción",
        shortcut: "Atajo",
        method: "Método",
        description: "Descripción",
        note: "Nota:",
        noteContent: "Los atajos de teclado se desactivan al escribir en campos de entrada, áreas de texto o elementos editables para evitar conflictos.",
        undoAction: "Deshacer",
        undoDescription: "Deshacer la última acción",
        redoAction: "Rehacer",
        redoDescription: "Rehacer la última acción deshecha",
        redoAltAction: "Rehacer (Alternativo)",
        redoAltDescription: "Atajo alternativo para rehacer",
        helpAction: "Ayuda",
        helpDescription: "Abrir diálogo de ayuda con atajos de teclado",
        zoomInAction: "Acercar",
        zoomInShortcut: "Rueda del ratón hacia arriba",
        zoomInDescription: "Acercar en el lienzo",
        zoomOutAction: "Alejar",
        zoomOutShortcut: "Rueda del ratón hacia abajo",
        zoomOutDescription: "Alejar del lienzo",
        panCanvasAction: "Desplazar lienzo",
        panCanvasShortcut: "Clic izquierdo + Arrastrar",
        panCanvasDescription: "Desplazar el lienzo en modo desplazamiento",
        contextMenuAction: "Menú contextual",
        contextMenuShortcut: "Clic derecho",
        contextMenuDescription: "Abrir menú contextual para elementos o espacio vacío",
        selectToolAction: "Herramienta de selección",
        selectToolShortcut: "Clic en botón Seleccionar",
        selectToolDescription: "Cambiar al modo de selección",
        panToolAction: "Herramienta de desplazamiento",
        panToolShortcut: "Clic en botón Desplazar",
        panToolDescription: "Cambiar al modo de desplazamiento para mover el lienzo",
        addItemAction: "Añadir elemento",
        addItemShortcut: "Clic en botón Añadir elemento",
        addItemDescription: "Abrir selector de iconos para añadir nuevos elementos",
        drawRectangleAction: "Dibujar rectángulo",
        drawRectangleShortcut: "Clic en botón Rectángulo",
        drawRectangleDescription: "Cambiar al modo de dibujo de rectángulos",
        createConnectorAction: "Crear conector",
        createConnectorShortcut: "Clic en botón Conector",
        createConnectorDescription: "Cambiar al modo de conector",
        addTextAction: "Añadir texto",
        addTextShortcut: "Clic en botón Texto",
        addTextDescription: "Crear un nuevo cuadro de texto"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Consejo: Crear conectores",
        tipConnectorTools: "Consejo: Herramientas de conectores",
        clickInstructionStart: "Haz clic",
        clickInstructionMiddle: "en el primer nodo o punto, luego",
        clickInstructionEnd: "en el segundo nodo o punto para crear una conexión.",
        nowClickTarget: "Ahora haz clic en el objetivo para completar la conexión.",
        dragStart: "Arrastra",
        dragEnd: "desde el primer nodo al segundo nodo para crear una conexión.",
        rerouteStart: "Para cambiar la ruta de un conector,",
        rerouteMiddle: "haz clic izquierdo",
        rerouteEnd: "en cualquier punto a lo largo de la línea del conector y arrastra para crear o mover puntos de anclaje."
    },
    lassoHintTooltip: {
        tipLasso: "Consejo: Selección de lazo",
        tipFreehandLasso: "Consejo: Selección de lazo libre",
        lassoDragStart: "Haz clic y arrastra",
        lassoDragEnd: "para dibujar un cuadro de selección rectangular alrededor de los elementos que deseas seleccionar.",
        freehandDragStart: "Haz clic y arrastra",
        freehandDragMiddle: "para dibujar una",
        freehandDragEnd: "forma libre",
        freehandComplete: "alrededor de los elementos. Suelta para seleccionar todos los elementos dentro de la forma.",
        moveStart: "Una vez seleccionados,",
        moveMiddle: "haz clic dentro de la selección",
        moveEnd: "y arrastra para mover todos los elementos seleccionados juntos."
    },
    importHintTooltip: {
        title: "Importar diagramas",
        instructionStart: "Para importar diagramas, haz clic en el",
        menuButton: "botón de menú",
        instructionMiddle: "(☰) en la esquina superior izquierda, luego selecciona",
        openButton: "\"Abrir\"",
        instructionEnd: "para cargar tus archivos de diagrama."
    },
    connectorRerouteTooltip: {
        title: "Consejo: Cambiar ruta de conectores",
        instructionStart: "Una vez que tus conectores estén colocados, puedes cambiar su ruta como desees.",
        instructionSelect: "Selecciona el conector",
        instructionMiddle: "primero, luego",
        instructionClick: "haz clic en la ruta del conector",
        instructionAnd: "y",
        instructionDrag: "arrastra",
        instructionEnd: "para cambiarlo!"
    },
    connectorEmptySpaceTooltip: {
        message: "Para conectar este conector a un nodo,",
        instruction: "haz clic izquierdo en el extremo del conector y arrástralo al nodo deseado."
    },
    settings: {
        zoom: {
            description: "Configura el comportamiento del zoom al usar la rueda del ratón.",
            zoomToCursor: "Zoom al cursor",
            zoomToCursorDesc: "Cuando está habilitado, el zoom se centra en la posición del cursor del ratón. Cuando está deshabilitado, el zoom se centra en el lienzo."
        },
        hotkeys: {
            title: "Configuración de atajos",
            profile: "Perfil de atajos",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Sin atajos",
            tool: "Herramienta",
            hotkey: "Atajo",
            toolSelect: "Seleccionar",
            toolPan: "Desplazar",
            toolAddItem: "Añadir elemento",
            toolRectangle: "Rectángulo",
            toolConnector: "Conector",
            toolText: "Texto",
            note: "Nota: Los atajos funcionan cuando no estás escribiendo en campos de texto"
        },
        pan: {
            title: "Configuración de desplazamiento",
            mousePanOptions: "Opciones de desplazamiento con ratón",
            emptyAreaClickPan: "Clic y arrastrar en área vacía",
            middleClickPan: "Clic central y arrastrar",
            rightClickPan: "Clic derecho y arrastrar",
            ctrlClickPan: "Ctrl + clic y arrastrar",
            altClickPan: "Alt + clic y arrastrar",
            keyboardPanOptions: "Opciones de desplazamiento con teclado",
            arrowKeys: "Teclas de flechas",
            wasdKeys: "Teclas WASD",
            ijklKeys: "Teclas IJKL",
            keyboardPanSpeed: "Velocidad de desplazamiento con teclado",
            note: "Nota: Las opciones de desplazamiento funcionan además de la herramienta de desplazamiento dedicada"
        },
        connector: {
            title: "Configuración de conectores",
            connectionMode: "Modo de creación de conexiones",
            clickMode: "Modo clic (Recomendado)",
            clickModeDesc: "Haz clic en el primer nodo, luego haz clic en el segundo nodo para crear una conexión",
            dragMode: "Modo arrastrar",
            dragModeDesc: "Haz clic y arrastra desde el primer nodo hasta el segundo nodo",
            note: "Nota: Puedes cambiar esta configuración en cualquier momento. El modo seleccionado se usará cuando la herramienta de conector esté activa."
        },
        iconPacks: {
            title: "Gestión de Paquetes de Iconos",
            lazyLoading: "Activar Carga Diferida",
            lazyLoadingDesc: "Cargar paquetes de iconos bajo demanda para un inicio más rápido",
            availablePacks: "Paquetes de Iconos Disponibles",
            coreIsoflow: "Core Isoflow (Siempre Cargado)",
            alwaysEnabled: "Siempre activado",
            awsPack: "Iconos AWS",
            gcpPack: "Iconos Google Cloud",
            azurePack: "Iconos Azure",
            kubernetesPack: "Iconos Kubernetes",
            loading: "Cargando...",
            loaded: "Cargado",
            notLoaded: "No cargado",
            iconCount: "{count} iconos",
            lazyLoadingDisabledNote: "La carga diferida está desactivada. Todos los paquetes de iconos se cargan al iniciar.",
            note: "Los paquetes de iconos se pueden activar o desactivar según tus necesidades. Los paquetes desactivados reducirán el uso de memoria y mejorarán el rendimiento."
        }
    },
    lazyLoadingWelcome: {
        title: "Nueva Funcionalidad: ¡Carga Diferida!",
        message: "¡Hola! Después de la demanda popular, hemos implementado la Carga Diferida de iconos, así que ahora si quieres activar paquetes de iconos no estándar puedes activarlos en la sección 'Configuración'.",
        configPath: "Haz clic en el icono de Hamburguesa",
        configPath2: "en la esquina superior izquierda para acceder a la Configuración.",
        canDisable: "Puedes desactivar este comportamiento si lo deseas.",
        signature: "-Stan"
    }
};
const es_ES = es_ES_locale;
const pt_BR_locale = {
    common: {
        exampleText: "Este é um texto de exemplo"
    },
    mainMenu: {
        undo: "Desfazer",
        redo: "Refazer",
        open: "Abrir",
        exportJson: "Exportar como JSON",
        exportCompactJson: "Exportar como JSON compacto",
        exportImage: "Exportar como imagem",
        clearCanvas: "Limpar a tela",
        settings: "Configurações",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Atalhos de teclado e ajuda",
        close: "Fechar",
        keyboardShortcuts: "Atalhos de teclado",
        mouseInteractions: "Interações do mouse",
        action: "Ação",
        shortcut: "Atalho",
        method: "Método",
        description: "Descrição",
        note: "Nota:",
        noteContent: "Os atalhos de teclado são desabilitados ao digitar em campos de entrada, áreas de texto ou elementos editáveis para evitar conflitos.",
        undoAction: "Desfazer",
        undoDescription: "Desfazer a última ação",
        redoAction: "Refazer",
        redoDescription: "Refazer a última ação desfeita",
        redoAltAction: "Refazer (Alternativo)",
        redoAltDescription: "Atalho alternativo para refazer",
        helpAction: "Ajuda",
        helpDescription: "Abrir diálogo de ajuda com atalhos de teclado",
        zoomInAction: "Aumentar zoom",
        zoomInShortcut: "Roda do mouse para cima",
        zoomInDescription: "Aumentar o zoom na tela",
        zoomOutAction: "Diminuir zoom",
        zoomOutShortcut: "Roda do mouse para baixo",
        zoomOutDescription: "Diminuir o zoom da tela",
        panCanvasAction: "Mover tela",
        panCanvasShortcut: "Clique esquerdo + Arrastar",
        panCanvasDescription: "Mover a tela no modo de movimentação",
        contextMenuAction: "Menu de contexto",
        contextMenuShortcut: "Clique direito",
        contextMenuDescription: "Abrir menu de contexto para itens ou espaço vazio",
        selectToolAction: "Ferramenta de seleção",
        selectToolShortcut: "Clique no botão Selecionar",
        selectToolDescription: "Mudar para o modo de seleção",
        panToolAction: "Ferramenta de movimentação",
        panToolShortcut: "Clique no botão Mover",
        panToolDescription: "Mudar para o modo de movimentação da tela",
        addItemAction: "Adicionar item",
        addItemShortcut: "Clique no botão Adicionar item",
        addItemDescription: "Abrir seletor de ícones para adicionar novos itens",
        drawRectangleAction: "Desenhar retângulo",
        drawRectangleShortcut: "Clique no botão Retângulo",
        drawRectangleDescription: "Mudar para o modo de desenho de retângulos",
        createConnectorAction: "Criar conector",
        createConnectorShortcut: "Clique no botão Conector",
        createConnectorDescription: "Mudar para o modo de conector",
        addTextAction: "Adicionar texto",
        addTextShortcut: "Clique no botão Texto",
        addTextDescription: "Criar uma nova caixa de texto"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Dica: Criar conectores",
        tipConnectorTools: "Dica: Ferramentas de conectores",
        clickInstructionStart: "Clique",
        clickInstructionMiddle: "no primeiro nó ou ponto, depois",
        clickInstructionEnd: "no segundo nó ou ponto para criar uma conexão.",
        nowClickTarget: "Agora clique no alvo para completar a conexão.",
        dragStart: "Arraste",
        dragEnd: "do primeiro nó ao segundo nó para criar uma conexão.",
        rerouteStart: "Para redirecionar um conector,",
        rerouteMiddle: "clique com o botão esquerdo",
        rerouteEnd: "em qualquer ponto ao longo da linha do conector e arraste para criar ou mover pontos de ancoragem."
    },
    lassoHintTooltip: {
        tipLasso: "Dica: Seleção com laço",
        tipFreehandLasso: "Dica: Seleção com laço livre",
        lassoDragStart: "Clique e arraste",
        lassoDragEnd: "para desenhar uma caixa de seleção retangular ao redor dos itens que você deseja selecionar.",
        freehandDragStart: "Clique e arraste",
        freehandDragMiddle: "para desenhar uma",
        freehandDragEnd: "forma livre",
        freehandComplete: "ao redor dos itens. Solte para selecionar todos os itens dentro da forma.",
        moveStart: "Uma vez selecionados,",
        moveMiddle: "clique dentro da seleção",
        moveEnd: "e arraste para mover todos os itens selecionados juntos."
    },
    importHintTooltip: {
        title: "Importar diagramas",
        instructionStart: "Para importar diagramas, clique no",
        menuButton: "botão de menu",
        instructionMiddle: "(☰) no canto superior esquerdo, depois selecione",
        openButton: "\"Abrir\"",
        instructionEnd: "para carregar seus arquivos de diagrama."
    },
    connectorRerouteTooltip: {
        title: "Dica: Redirecionar conectores",
        instructionStart: "Uma vez que seus conectores estejam posicionados, você pode redirecioná-los como desejar.",
        instructionSelect: "Selecione o conector",
        instructionMiddle: "primeiro, depois",
        instructionClick: "clique no caminho do conector",
        instructionAnd: "e",
        instructionDrag: "arraste",
        instructionEnd: "para alterá-lo!"
    },
    connectorEmptySpaceTooltip: {
        message: "Para conectar este conector a um nó,",
        instruction: "clique com o botão esquerdo na extremidade do conector e arraste-o para o nó desejado."
    },
    settings: {
        zoom: {
            description: "Configurar o comportamento do zoom ao usar a roda do mouse.",
            zoomToCursor: "Zoom no cursor",
            zoomToCursorDesc: "Quando habilitado, o zoom é centralizado na posição do cursor do mouse. Quando desabilitado, o zoom é centralizado na tela."
        },
        hotkeys: {
            title: "Configurações de atalhos",
            profile: "Perfil de atalhos",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Sem atalhos",
            tool: "Ferramenta",
            hotkey: "Atalho",
            toolSelect: "Selecionar",
            toolPan: "Mover",
            toolAddItem: "Adicionar item",
            toolRectangle: "Retângulo",
            toolConnector: "Conector",
            toolText: "Texto",
            note: "Nota: Os atalhos funcionam quando você não está digitando em campos de texto"
        },
        pan: {
            title: "Configurações de movimentação",
            mousePanOptions: "Opções de movimentação com mouse",
            emptyAreaClickPan: "Clicar e arrastar em área vazia",
            middleClickPan: "Clicar com o botão do meio e arrastar",
            rightClickPan: "Clicar com o botão direito e arrastar",
            ctrlClickPan: "Ctrl + clicar e arrastar",
            altClickPan: "Alt + clicar e arrastar",
            keyboardPanOptions: "Opções de movimentação com teclado",
            arrowKeys: "Teclas de seta",
            wasdKeys: "Teclas WASD",
            ijklKeys: "Teclas IJKL",
            keyboardPanSpeed: "Velocidade de movimentação com teclado",
            note: "Nota: As opções de movimentação funcionam além da ferramenta de movimentação dedicada"
        },
        connector: {
            title: "Configurações de conectores",
            connectionMode: "Modo de criação de conexão",
            clickMode: "Modo clique (Recomendado)",
            clickModeDesc: "Clique no primeiro nó, depois clique no segundo nó para criar uma conexão",
            dragMode: "Modo arrastar",
            dragModeDesc: "Clique e arraste do primeiro nó ao segundo nó",
            note: "Nota: Você pode alterar esta configuração a qualquer momento. O modo selecionado será usado quando a ferramenta de conector estiver ativa."
        },
        iconPacks: {
            title: "Gerenciamento de Pacotes de Ícones",
            lazyLoading: "Ativar Carregamento Sob Demanda",
            lazyLoadingDesc: "Carregar pacotes de ícones sob demanda para inicialização mais rápida",
            availablePacks: "Pacotes de Ícones Disponíveis",
            coreIsoflow: "Core Isoflow (Sempre Carregado)",
            alwaysEnabled: "Sempre ativado",
            awsPack: "Ícones AWS",
            gcpPack: "Ícones Google Cloud",
            azurePack: "Ícones Azure",
            kubernetesPack: "Ícones Kubernetes",
            loading: "Carregando...",
            loaded: "Carregado",
            notLoaded: "Não carregado",
            iconCount: "{count} ícones",
            lazyLoadingDisabledNote: "O carregamento sob demanda está desativado. Todos os pacotes de ícones são carregados na inicialização.",
            note: "Os pacotes de ícones podem ser ativados ou desativados conforme suas necessidades. Pacotes desativados reduzirão o uso de memória e melhorarão o desempenho."
        }
    },
    lazyLoadingWelcome: {
        title: "Novo Recurso: Carregamento Sob Demanda!",
        message: "Ei! Após demanda popular, implementamos o Carregamento Sob Demanda de ícones, então agora se você quiser ativar pacotes de ícones não padrão, você pode ativá-los na seção 'Configuração'.",
        configPath: "Clique no ícone do Menu",
        configPath2: "no canto superior esquerdo para acessar a Configuração.",
        canDisable: "Você pode desativar esse comportamento se desejar.",
        signature: "-Stan"
    }
};
const pt_BR = pt_BR_locale;
const fr_FR_locale = {
    common: {
        exampleText: "Ceci est un texte d'exemple"
    },
    mainMenu: {
        undo: "Annuler",
        redo: "Refaire",
        open: "Ouvrir",
        exportJson: "Exporter en JSON",
        exportCompactJson: "Exporter en JSON compact",
        exportImage: "Exporter en image",
        clearCanvas: "Effacer le canevas",
        settings: "Paramètres",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Raccourcis clavier et aide",
        close: "Fermer",
        keyboardShortcuts: "Raccourcis clavier",
        mouseInteractions: "Interactions de la souris",
        action: "Action",
        shortcut: "Raccourci",
        method: "Méthode",
        description: "Description",
        note: "Remarque :",
        noteContent: "Les raccourcis clavier sont désactivés lors de la saisie dans les champs de saisie, les zones de texte ou les éléments modifiables pour éviter les conflits.",
        undoAction: "Annuler",
        undoDescription: "Annuler la dernière action",
        redoAction: "Refaire",
        redoDescription: "Refaire la dernière action annulée",
        redoAltAction: "Refaire (Alternatif)",
        redoAltDescription: "Raccourci alternatif pour refaire",
        helpAction: "Aide",
        helpDescription: "Ouvrir la boîte de dialogue d'aide avec les raccourcis clavier",
        zoomInAction: "Zoom avant",
        zoomInShortcut: "Molette de la souris vers le haut",
        zoomInDescription: "Effectuer un zoom avant sur le canevas",
        zoomOutAction: "Zoom arrière",
        zoomOutShortcut: "Molette de la souris vers le bas",
        zoomOutDescription: "Effectuer un zoom arrière sur le canevas",
        panCanvasAction: "Déplacer le canevas",
        panCanvasShortcut: "Clic gauche + Glisser",
        panCanvasDescription: "Déplacer le canevas en mode déplacement",
        contextMenuAction: "Menu contextuel",
        contextMenuShortcut: "Clic droit",
        contextMenuDescription: "Ouvrir le menu contextuel pour les éléments ou l'espace vide",
        selectToolAction: "Outil de sélection",
        selectToolShortcut: "Cliquer sur le bouton Sélectionner",
        selectToolDescription: "Passer en mode sélection",
        panToolAction: "Outil de déplacement",
        panToolShortcut: "Cliquer sur le bouton Déplacer",
        panToolDescription: "Passer en mode déplacement pour déplacer le canevas",
        addItemAction: "Ajouter un élément",
        addItemShortcut: "Cliquer sur le bouton Ajouter un élément",
        addItemDescription: "Ouvrir le sélecteur d'icônes pour ajouter de nouveaux éléments",
        drawRectangleAction: "Dessiner un rectangle",
        drawRectangleShortcut: "Cliquer sur le bouton Rectangle",
        drawRectangleDescription: "Passer en mode dessin de rectangles",
        createConnectorAction: "Créer un connecteur",
        createConnectorShortcut: "Cliquer sur le bouton Connecteur",
        createConnectorDescription: "Passer en mode connecteur",
        addTextAction: "Ajouter du texte",
        addTextShortcut: "Cliquer sur le bouton Texte",
        addTextDescription: "Créer une nouvelle zone de texte"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Astuce : Créer des connecteurs",
        tipConnectorTools: "Astuce : Outils de connecteurs",
        clickInstructionStart: "Cliquez",
        clickInstructionMiddle: "sur le premier nœud ou point, puis",
        clickInstructionEnd: "sur le deuxième nœud ou point pour créer une connexion.",
        nowClickTarget: "Cliquez maintenant sur la cible pour terminer la connexion.",
        dragStart: "Glissez",
        dragEnd: "du premier nœud au deuxième nœud pour créer une connexion.",
        rerouteStart: "Pour réacheminer un connecteur,",
        rerouteMiddle: "cliquez avec le bouton gauche",
        rerouteEnd: "sur n'importe quel point le long de la ligne du connecteur et glissez pour créer ou déplacer des points d'ancrage."
    },
    lassoHintTooltip: {
        tipLasso: "Astuce : Sélection au lasso",
        tipFreehandLasso: "Astuce : Sélection au lasso libre",
        lassoDragStart: "Cliquez et glissez",
        lassoDragEnd: "pour dessiner une zone de sélection rectangulaire autour des éléments que vous souhaitez sélectionner.",
        freehandDragStart: "Cliquez et glissez",
        freehandDragMiddle: "pour dessiner une",
        freehandDragEnd: "forme libre",
        freehandComplete: "autour des éléments. Relâchez pour sélectionner tous les éléments à l'intérieur de la forme.",
        moveStart: "Une fois sélectionnés,",
        moveMiddle: "cliquez à l'intérieur de la sélection",
        moveEnd: "et glissez pour déplacer tous les éléments sélectionnés ensemble."
    },
    importHintTooltip: {
        title: "Importer des diagrammes",
        instructionStart: "Pour importer des diagrammes, cliquez sur le",
        menuButton: "bouton de menu",
        instructionMiddle: "(☰) dans le coin supérieur gauche, puis sélectionnez",
        openButton: "\"Ouvrir\"",
        instructionEnd: "pour charger vos fichiers de diagramme."
    },
    connectorRerouteTooltip: {
        title: "Astuce : Réacheminer les connecteurs",
        instructionStart: "Une fois vos connecteurs placés, vous pouvez les réacheminer comme vous le souhaitez.",
        instructionSelect: "Sélectionnez le connecteur",
        instructionMiddle: "d'abord, puis",
        instructionClick: "cliquez sur le chemin du connecteur",
        instructionAnd: "et",
        instructionDrag: "glissez",
        instructionEnd: "pour le modifier !"
    },
    connectorEmptySpaceTooltip: {
        message: "Pour connecter ce connecteur à un nœud,",
        instruction: "cliquez avec le bouton gauche sur l'extrémité du connecteur et faites-le glisser vers le nœud souhaité."
    },
    settings: {
        zoom: {
            description: "Configurer le comportement du zoom lors de l'utilisation de la molette de la souris.",
            zoomToCursor: "Zoom sur le curseur",
            zoomToCursorDesc: "Lorsqu'il est activé, le zoom est centré sur la position du curseur de la souris. Lorsqu'il est désactivé, le zoom est centré sur le canevas."
        },
        hotkeys: {
            title: "Paramètres des raccourcis",
            profile: "Profil de raccourcis",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Aucun raccourci",
            tool: "Outil",
            hotkey: "Raccourci",
            toolSelect: "Sélectionner",
            toolPan: "Déplacer",
            toolAddItem: "Ajouter un élément",
            toolRectangle: "Rectangle",
            toolConnector: "Connecteur",
            toolText: "Texte",
            note: "Remarque : Les raccourcis fonctionnent lorsque vous ne tapez pas dans des champs de texte"
        },
        pan: {
            title: "Paramètres de déplacement",
            mousePanOptions: "Options de déplacement à la souris",
            emptyAreaClickPan: "Cliquer et glisser sur une zone vide",
            middleClickPan: "Clic du milieu et glisser",
            rightClickPan: "Clic droit et glisser",
            ctrlClickPan: "Ctrl + clic et glisser",
            altClickPan: "Alt + clic et glisser",
            keyboardPanOptions: "Options de déplacement au clavier",
            arrowKeys: "Touches fléchées",
            wasdKeys: "Touches WASD",
            ijklKeys: "Touches IJKL",
            keyboardPanSpeed: "Vitesse de déplacement au clavier",
            note: "Remarque : Les options de déplacement fonctionnent en plus de l'outil de déplacement dédié"
        },
        connector: {
            title: "Paramètres des connecteurs",
            connectionMode: "Mode de création de connexion",
            clickMode: "Mode clic (Recommandé)",
            clickModeDesc: "Cliquez sur le premier nœud, puis cliquez sur le deuxième nœud pour créer une connexion",
            dragMode: "Mode glisser",
            dragModeDesc: "Cliquez et glissez du premier nœud au deuxième nœud",
            note: "Remarque : Vous pouvez modifier ce paramètre à tout moment. Le mode sélectionné sera utilisé lorsque l'outil de connecteur est actif."
        },
        iconPacks: {
            title: "Gestion des Packs d'Icônes",
            lazyLoading: "Activer le Chargement Paresseux",
            lazyLoadingDesc: "Charger les packs d'icônes à la demande pour un démarrage plus rapide",
            availablePacks: "Packs d'Icônes Disponibles",
            coreIsoflow: "Core Isoflow (Toujours Chargé)",
            alwaysEnabled: "Toujours activé",
            awsPack: "Icônes AWS",
            gcpPack: "Icônes Google Cloud",
            azurePack: "Icônes Azure",
            kubernetesPack: "Icônes Kubernetes",
            loading: "Chargement...",
            loaded: "Chargé",
            notLoaded: "Non chargé",
            iconCount: "{count} icônes",
            lazyLoadingDisabledNote: "Le chargement paresseux est désactivé. Tous les packs d'icônes sont chargés au démarrage.",
            note: "Les packs d'icônes peuvent être activés ou désactivés selon vos besoins. Les packs désactivés réduiront l'utilisation de la mémoire et amélioreront les performances."
        }
    },
    lazyLoadingWelcome: {
        title: "Nouvelle Fonctionnalité : Chargement Paresseux !",
        message: "Salut ! Suite à une forte demande, nous avons implémenté le Chargement Paresseux des icônes, donc maintenant si vous voulez activer des packs d'icônes non standard, vous pouvez les activer dans la section 'Configuration'.",
        configPath: "Cliquez sur l'icône Hamburger",
        configPath2: "en haut à gauche pour accéder à la Configuration.",
        canDisable: "Vous pouvez désactiver ce comportement si vous le souhaitez.",
        signature: "-Stan"
    }
};
const fr_FR = fr_FR_locale;
const hi_IN_locale = {
    common: {
        exampleText: "यह एक उदाहरण पाठ है"
    },
    mainMenu: {
        undo: "पूर्ववत करें",
        redo: "फिर से करें",
        open: "खोलें",
        exportJson: "JSON के रूप में निर्यात करें",
        exportCompactJson: "संक्षिप्त JSON के रूप में निर्यात करें",
        exportImage: "छवि के रूप में निर्यात करें",
        clearCanvas: "कैनवास साफ़ करें",
        settings: "सेटिंग्स",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "कीबोर्ड शॉर्टकट और सहायता",
        close: "बंद करें",
        keyboardShortcuts: "कीबोर्ड शॉर्टकट",
        mouseInteractions: "माउस इंटरैक्शन",
        action: "क्रिया",
        shortcut: "शॉर्टकट",
        method: "विधि",
        description: "विवरण",
        note: "नोट:",
        noteContent: "टकराव से बचने के लिए इनपुट फ़ील्ड, टेक्स्ट एरिया या संपादन योग्य तत्वों में टाइप करते समय कीबोर्ड शॉर्टकट अक्षम हो जाते हैं।",
        undoAction: "पूर्ववत करें",
        undoDescription: "अंतिम क्रिया को पूर्ववत करें",
        redoAction: "फिर से करें",
        redoDescription: "अंतिम पूर्ववत की गई क्रिया को फिर से करें",
        redoAltAction: "फिर से करें (वैकल्पिक)",
        redoAltDescription: "फिर से करने के लिए वैकल्पिक शॉर्टकट",
        helpAction: "सहायता",
        helpDescription: "कीबोर्ड शॉर्टकट के साथ सहायता संवाद खोलें",
        zoomInAction: "ज़ूम इन करें",
        zoomInShortcut: "माउस व्हील ऊपर",
        zoomInDescription: "कैनवास पर ज़ूम इन करें",
        zoomOutAction: "ज़ूम आउट करें",
        zoomOutShortcut: "माउस व्हील नीचे",
        zoomOutDescription: "कैनवास से ज़ूम आउट करें",
        panCanvasAction: "कैनवास को पैन करें",
        panCanvasShortcut: "बाएँ-क्लिक + ड्रैग",
        panCanvasDescription: "पैन मोड में कैनवास को पैन करें",
        contextMenuAction: "संदर्भ मेनू",
        contextMenuShortcut: "राइट-क्लिक",
        contextMenuDescription: "आइटम या खाली स्थान के लिए संदर्भ मेनू खोलें",
        selectToolAction: "चयन उपकरण",
        selectToolShortcut: "चयन बटन क्लिक करें",
        selectToolDescription: "चयन मोड पर स्विच करें",
        panToolAction: "पैन उपकरण",
        panToolShortcut: "पैन बटन क्लिक करें",
        panToolDescription: "कैनवास को स्थानांतरित करने के लिए पैन मोड पर स्विच करें",
        addItemAction: "आइटम जोड़ें",
        addItemShortcut: "आइटम जोड़ें बटन क्लिक करें",
        addItemDescription: "नए आइटम जोड़ने के लिए आइकन पिकर खोलें",
        drawRectangleAction: "आयत बनाएं",
        drawRectangleShortcut: "आयत बटन क्लिक करें",
        drawRectangleDescription: "आयत ड्राइंग मोड पर स्विच करें",
        createConnectorAction: "कनेक्टर बनाएं",
        createConnectorShortcut: "कनेक्टर बटन क्लिक करें",
        createConnectorDescription: "कनेक्टर मोड पर स्विच करें",
        addTextAction: "टेक्स्ट जोड़ें",
        addTextShortcut: "टेक्स्ट बटन क्लिक करें",
        addTextDescription: "एक नया टेक्स्ट बॉक्स बनाएं"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "टिप: कनेक्टर बनाना",
        tipConnectorTools: "टिप: कनेक्टर उपकरण",
        clickInstructionStart: "क्लिक करें",
        clickInstructionMiddle: "पहले नोड या बिंदु पर, फिर",
        clickInstructionEnd: "दूसरे नोड या बिंदु पर कनेक्शन बनाने के लिए।",
        nowClickTarget: "अब कनेक्शन पूरा करने के लिए लक्ष्य पर क्लिक करें।",
        dragStart: "ड्रैग करें",
        dragEnd: "पहले नोड से दूसरे नोड तक कनेक्शन बनाने के लिए।",
        rerouteStart: "कनेक्टर को पुनर्मार्गित करने के लिए,",
        rerouteMiddle: "बाएँ-क्लिक करें",
        rerouteEnd: "कनेक्टर लाइन के साथ किसी भी बिंदु पर और एंकर बिंदुओं को बनाने या स्थानांतरित करने के लिए ड्रैग करें।"
    },
    lassoHintTooltip: {
        tipLasso: "टिप: लासो चयन",
        tipFreehandLasso: "टिप: फ्रीहैंड लासो चयन",
        lassoDragStart: "क्लिक करें और ड्रैग करें",
        lassoDragEnd: "उन आइटम के चारों ओर एक आयताकार चयन बॉक्स बनाने के लिए जिन्हें आप चुनना चाहते हैं।",
        freehandDragStart: "क्लिक करें और ड्रैग करें",
        freehandDragMiddle: "एक बनाने के लिए",
        freehandDragEnd: "मुक्त आकार",
        freehandComplete: "आइटम के चारों ओर। आकार के अंदर सभी आइटम का चयन करने के लिए छोड़ें।",
        moveStart: "एक बार चयनित होने पर,",
        moveMiddle: "चयन के अंदर क्लिक करें",
        moveEnd: "और सभी चयनित आइटम को एक साथ स्थानांतरित करने के लिए ड्रैग करें।"
    },
    importHintTooltip: {
        title: "आरेख आयात करें",
        instructionStart: "आरेख आयात करने के लिए, क्लिक करें",
        menuButton: "मेनू बटन",
        instructionMiddle: "(☰) ऊपरी बाएँ कोने में, फिर चुनें",
        openButton: "\"खोलें\"",
        instructionEnd: "अपनी आरेख फ़ाइलें लोड करने के लिए।"
    },
    connectorRerouteTooltip: {
        title: "टिप: कनेक्टर्स को पुनर्मार्गित करें",
        instructionStart: "एक बार आपके कनेक्टर्स स्थापित हो जाने के बाद आप उन्हें अपनी इच्छानुसार पुनर्मार्गित कर सकते हैं।",
        instructionSelect: "कनेक्टर का चयन करें",
        instructionMiddle: "पहले, फिर",
        instructionClick: "कनेक्टर पथ पर क्लिक करें",
        instructionAnd: "और",
        instructionDrag: "ड्रैग करें",
        instructionEnd: "इसे बदलने के लिए!"
    },
    connectorEmptySpaceTooltip: {
        message: "इस कनेक्टर को एक नोड से कनेक्ट करने के लिए,",
        instruction: "कनेक्टर के अंत पर बाईं-क्लिक करें और इसे वांछित नोड पर खींचें।"
    },
    settings: {
        zoom: {
            description: "माउस व्हील का उपयोग करते समय ज़ूम व्यवहार को कॉन्फ़िगर करें।",
            zoomToCursor: "कर्सर पर ज़ूम करें",
            zoomToCursorDesc: "सक्षम होने पर, माउस कर्सर की स्थिति पर केंद्रित ज़ूम इन/आउट। अक्षम होने पर, ज़ूम कैनवास पर केंद्रित होता है।"
        },
        hotkeys: {
            title: "शॉर्टकट सेटिंग्स",
            profile: "शॉर्टकट प्रोफ़ाइल",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "कोई शॉर्टकट नहीं",
            tool: "उपकरण",
            hotkey: "शॉर्टकट",
            toolSelect: "चयन करें",
            toolPan: "पैन करें",
            toolAddItem: "आइटम जोड़ें",
            toolRectangle: "आयत",
            toolConnector: "कनेक्टर",
            toolText: "टेक्स्ट",
            note: "नोट: टेक्स्ट फ़ील्ड में टाइप न करने पर शॉर्टकट काम करते हैं"
        },
        pan: {
            title: "पैन सेटिंग्स",
            mousePanOptions: "माउस पैन विकल्प",
            emptyAreaClickPan: "खाली क्षेत्र पर क्लिक करें और ड्रैग करें",
            middleClickPan: "मध्य क्लिक करें और ड्रैग करें",
            rightClickPan: "राइट क्लिक करें और ड्रैग करें",
            ctrlClickPan: "Ctrl + क्लिक करें और ड्रैग करें",
            altClickPan: "Alt + क्लिक करें और ड्रैग करें",
            keyboardPanOptions: "कीबोर्ड पैन विकल्प",
            arrowKeys: "एरो कुंजी",
            wasdKeys: "WASD कुंजी",
            ijklKeys: "IJKL कुंजी",
            keyboardPanSpeed: "कीबोर्ड पैन गति",
            note: "नोट: समर्पित पैन उपकरण के अलावा पैन विकल्प काम करते हैं"
        },
        connector: {
            title: "कनेक्टर सेटिंग्स",
            connectionMode: "कनेक्शन निर्माण मोड",
            clickMode: "क्लिक मोड (अनुशंसित)",
            clickModeDesc: "पहले नोड पर क्लिक करें, फिर कनेक्शन बनाने के लिए दूसरे नोड पर क्लिक करें",
            dragMode: "ड्रैग मोड",
            dragModeDesc: "पहले नोड से दूसरे नोड तक क्लिक करें और ड्रैग करें",
            note: "नोट: आप किसी भी समय इस सेटिंग को बदल सकते हैं। जब कनेक्टर उपकरण सक्रिय होता है तो चयनित मोड का उपयोग किया जाएगा।"
        },
        iconPacks: {
            title: "आइकन पैक प्रबंधन",
            lazyLoading: "लेज़ी लोडिंग सक्षम करें",
            lazyLoadingDesc: "तेज़ स्टार्टअप के लिए आवश्यकता पर आइकन पैक लोड करें",
            availablePacks: "उपलब्ध आइकन पैक",
            coreIsoflow: "Core Isoflow (हमेशा लोड)",
            alwaysEnabled: "हमेशा सक्षम",
            awsPack: "AWS आइकन",
            gcpPack: "Google Cloud आइकन",
            azurePack: "Azure आइकन",
            kubernetesPack: "Kubernetes आइकन",
            loading: "लोड हो रहा है...",
            loaded: "लोड किया गया",
            notLoaded: "लोड नहीं किया गया",
            iconCount: "{count} आइकन",
            lazyLoadingDisabledNote: "लेज़ी लोडिंग अक्षम है। सभी आइकन पैक स्टार्टअप पर लोड किए जाते हैं।",
            note: "आइकन पैक आपकी आवश्यकताओं के आधार पर सक्षम या अक्षम किए जा सकते हैं। अक्षम पैक मेमोरी उपयोग को कम करेंगे और प्रदर्शन में सुधार करेंगे।"
        }
    },
    lazyLoadingWelcome: {
        title: "नई सुविधा: लेज़ी लोडिंग!",
        message: "अरे! लोकप्रिय मांग के बाद, हमने आइकन की लेज़ी लोडिंग लागू की है, इसलिए अब यदि आप गैर-मानक आइकन पैक सक्षम करना चाहते हैं तो आप उन्हें 'कॉन्फ़िगरेशन' अनुभाग में सक्षम कर सकते हैं।",
        configPath: "हैमबर्गर आइकन पर क्लिक करें",
        configPath2: "कॉन्फ़िगरेशन तक पहुंचने के लिए ऊपरी बाएं में।",
        canDisable: "यदि आप चाहें तो आप इस व्यवहार को अक्षम कर सकते हैं।",
        signature: "-Stan"
    }
};
const hi_IN = hi_IN_locale;
const bn_BD_locale = {
    common: {
        exampleText: "এটি একটি উদাহরণ পাঠ্য"
    },
    mainMenu: {
        undo: "পূর্বাবস্থায় ফেরান",
        redo: "পুনরায় করুন",
        open: "খুলুন",
        exportJson: "JSON হিসাবে রপ্তানি করুন",
        exportCompactJson: "কমপ্যাক্ট JSON হিসাবে রপ্তানি করুন",
        exportImage: "ছবি হিসাবে রপ্তানি করুন",
        clearCanvas: "ক্যানভাস পরিষ্কার করুন",
        settings: "সেটিংস",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "কীবোর্ড শর্টকাট এবং সহায়তা",
        close: "বন্ধ করুন",
        keyboardShortcuts: "কীবোর্ড শর্টকাট",
        mouseInteractions: "মাউস ইন্টারঅ্যাকশন",
        action: "ক্রিয়া",
        shortcut: "শর্টকাট",
        method: "পদ্ধতি",
        description: "বিবরণ",
        note: "নোট:",
        noteContent: "দ্বন্দ্ব এড়াতে ইনপুট ফিল্ড, টেক্সট এরিয়া বা সম্পাদনাযোগ্য উপাদানে টাইপ করার সময় কীবোর্ড শর্টকাট নিষ্ক্রিয় থাকে।",
        undoAction: "পূর্বাবস্থায় ফেরান",
        undoDescription: "শেষ ক্রিয়াটি পূর্বাবস্থায় ফেরান",
        redoAction: "পুনরায় করুন",
        redoDescription: "শেষ পূর্বাবস্থায় ফেরানো ক্রিয়া পুনরায় করুন",
        redoAltAction: "পুনরায় করুন (বিকল্প)",
        redoAltDescription: "পুনরায় করার জন্য বিকল্প শর্টকাট",
        helpAction: "সহায়তা",
        helpDescription: "কীবোর্ড শর্টকাট সহ সহায়তা ডায়ালগ খুলুন",
        zoomInAction: "জুম ইন করুন",
        zoomInShortcut: "মাউস হুইল উপরে",
        zoomInDescription: "ক্যানভাসে জুম ইন করুন",
        zoomOutAction: "জুম আউট করুন",
        zoomOutShortcut: "মাউস হুইল নিচে",
        zoomOutDescription: "ক্যানভাস থেকে জুম আউট করুন",
        panCanvasAction: "ক্যানভাস প্যান করুন",
        panCanvasShortcut: "বাম-ক্লিক + টেনে আনুন",
        panCanvasDescription: "প্যান মোডে ক্যানভাস প্যান করুন",
        contextMenuAction: "প্রসঙ্গ মেনু",
        contextMenuShortcut: "ডান-ক্লিক",
        contextMenuDescription: "আইটেম বা খালি স্থানের জন্য প্রসঙ্গ মেনু খুলুন",
        selectToolAction: "নির্বাচন টুল",
        selectToolShortcut: "নির্বাচন বোতামে ক্লিক করুন",
        selectToolDescription: "নির্বাচন মোডে স্যুইচ করুন",
        panToolAction: "প্যান টুল",
        panToolShortcut: "প্যান বোতামে ক্লিক করুন",
        panToolDescription: "ক্যানভাস সরানোর জন্য প্যান মোডে স্যুইচ করুন",
        addItemAction: "আইটেম যোগ করুন",
        addItemShortcut: "আইটেম যোগ করুন বোতামে ক্লিক করুন",
        addItemDescription: "নতুন আইটেম যোগ করতে আইকন পিকার খুলুন",
        drawRectangleAction: "আয়তক্ষেত্র আঁকুন",
        drawRectangleShortcut: "আয়তক্ষেত্র বোতামে ক্লিক করুন",
        drawRectangleDescription: "আয়তক্ষেত্র অঙ্কন মোডে স্যুইচ করুন",
        createConnectorAction: "সংযোগকারী তৈরি করুন",
        createConnectorShortcut: "সংযোগকারী বোতামে ক্লিক করুন",
        createConnectorDescription: "সংযোগকারী মোডে স্যুইচ করুন",
        addTextAction: "পাঠ্য যোগ করুন",
        addTextShortcut: "পাঠ্য বোতামে ক্লিক করুন",
        addTextDescription: "একটি নতুন টেক্সট বক্স তৈরি করুন"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "টিপ: সংযোগকারী তৈরি করা",
        tipConnectorTools: "টিপ: সংযোগকারী টুল",
        clickInstructionStart: "ক্লিক করুন",
        clickInstructionMiddle: "প্রথম নোড বা পয়েন্টে, তারপর",
        clickInstructionEnd: "দ্বিতীয় নোড বা পয়েন্টে একটি সংযোগ তৈরি করতে।",
        nowClickTarget: "সংযোগ সম্পূর্ণ করতে এখন লক্ষ্যে ক্লিক করুন।",
        dragStart: "টেনে আনুন",
        dragEnd: "প্রথম নোড থেকে দ্বিতীয় নোডে একটি সংযোগ তৈরি করতে।",
        rerouteStart: "একটি সংযোগকারী পুনর্নির্দেশ করতে,",
        rerouteMiddle: "বাম-ক্লিক করুন",
        rerouteEnd: "সংযোগকারী লাইনের সাথে যে কোনও পয়েন্টে এবং অ্যাঙ্কর পয়েন্ট তৈরি বা সরাতে টেনে আনুন।"
    },
    lassoHintTooltip: {
        tipLasso: "টিপ: ল্যাসো নির্বাচন",
        tipFreehandLasso: "টিপ: ফ্রিহ্যান্ড ল্যাসো নির্বাচন",
        lassoDragStart: "ক্লিক করুন এবং টেনে আনুন",
        lassoDragEnd: "আপনি যে আইটেমগুলি নির্বাচন করতে চান তার চারপাশে একটি আয়তক্ষেত্রাকার নির্বাচন বক্স আঁকতে।",
        freehandDragStart: "ক্লিক করুন এবং টেনে আনুন",
        freehandDragMiddle: "একটি আঁকতে",
        freehandDragEnd: "মুক্ত আকৃতি",
        freehandComplete: "আইটেমগুলির চারপাশে। আকৃতির ভিতরের সমস্ত আইটেম নির্বাচন করতে ছেড়ে দিন।",
        moveStart: "একবার নির্বাচিত হলে,",
        moveMiddle: "নির্বাচনের ভিতরে ক্লিক করুন",
        moveEnd: "এবং সমস্ত নির্বাচিত আইটেম একসাথে সরাতে টেনে আনুন।"
    },
    importHintTooltip: {
        title: "ডায়াগ্রাম আমদানি করুন",
        instructionStart: "ডায়াগ্রাম আমদানি করতে, ক্লিক করুন",
        menuButton: "মেনু বোতাম",
        instructionMiddle: "(☰) উপরের বাম কোণে, তারপর নির্বাচন করুন",
        openButton: "\"খুলুন\"",
        instructionEnd: "আপনার ডায়াগ্রাম ফাইল লোড করতে।"
    },
    connectorRerouteTooltip: {
        title: "টিপ: সংযোগকারী পুনর্নির্দেশ করুন",
        instructionStart: "একবার আপনার সংযোগকারী স্থাপন করা হলে আপনি আপনার ইচ্ছামতো তাদের পুনর্নির্দেশ করতে পারেন।",
        instructionSelect: "সংযোগকারী নির্বাচন করুন",
        instructionMiddle: "প্রথমে, তারপর",
        instructionClick: "সংযোগকারী পথে ক্লিক করুন",
        instructionAnd: "এবং",
        instructionDrag: "টেনে আনুন",
        instructionEnd: "এটি পরিবর্তন করতে!"
    },
    connectorEmptySpaceTooltip: {
        message: "এই সংযোগকারীটিকে একটি নোডের সাথে সংযোগ করতে,",
        instruction: "সংযোগকারীর শেষে বাম-ক্লিক করুন এবং এটিকে পছন্দসই নোডে টানুন।"
    },
    settings: {
        zoom: {
            description: "মাউস হুইল ব্যবহার করার সময় জুম আচরণ কনফিগার করুন।",
            zoomToCursor: "কার্সারে জুম করুন",
            zoomToCursorDesc: "সক্রিয় থাকলে, মাউস কার্সার অবস্থানে কেন্দ্রীভূত জুম ইন/আউট। নিষ্ক্রিয় থাকলে, জুম ক্যানভাসে কেন্দ্রীভূত।"
        },
        hotkeys: {
            title: "শর্টকাট সেটিংস",
            profile: "শর্টকাট প্রোফাইল",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "কোন শর্টকাট নেই",
            tool: "টুল",
            hotkey: "শর্টকাট",
            toolSelect: "নির্বাচন করুন",
            toolPan: "প্যান করুন",
            toolAddItem: "আইটেম যোগ করুন",
            toolRectangle: "আয়তক্ষেত্র",
            toolConnector: "সংযোগকারী",
            toolText: "পাঠ্য",
            note: "নোট: টেক্সট ফিল্ডে টাইপ না করার সময় শর্টকাটগুলি কাজ করে"
        },
        pan: {
            title: "প্যান সেটিংস",
            mousePanOptions: "মাউস প্যান বিকল্প",
            emptyAreaClickPan: "খালি এলাকায় ক্লিক করুন এবং টেনে আনুন",
            middleClickPan: "মধ্য ক্লিক করুন এবং টেনে আনুন",
            rightClickPan: "ডান ক্লিক করুন এবং টেনে আনুন",
            ctrlClickPan: "Ctrl + ক্লিক করুন এবং টেনে আনুন",
            altClickPan: "Alt + ক্লিক করুন এবং টেনে আনুন",
            keyboardPanOptions: "কীবোর্ড প্যান বিকল্প",
            arrowKeys: "তীর কী",
            wasdKeys: "WASD কী",
            ijklKeys: "IJKL কী",
            keyboardPanSpeed: "কীবোর্ড প্যান গতি",
            note: "নোট: নিবেদিত প্যান টুলের পাশাপাশি প্যান বিকল্পগুলি কাজ করে"
        },
        connector: {
            title: "সংযোগকারী সেটিংস",
            connectionMode: "সংযোগ তৈরির মোড",
            clickMode: "ক্লিক মোড (প্রস্তাবিত)",
            clickModeDesc: "প্রথম নোডে ক্লিক করুন, তারপর একটি সংযোগ তৈরি করতে দ্বিতীয় নোডে ক্লিক করুন",
            dragMode: "টেনে আনার মোড",
            dragModeDesc: "প্রথম নোড থেকে দ্বিতীয় নোডে ক্লিক করুন এবং টেনে আনুন",
            note: "নোট: আপনি যেকোনো সময় এই সেটিং পরিবর্তন করতে পারেন। সংযোগকারী টুল সক্রিয় থাকলে নির্বাচিত মোড ব্যবহার করা হবে।"
        },
        iconPacks: {
            title: "আইকন প্যাক ব্যবস্থাপনা",
            lazyLoading: "লেজি লোডিং সক্ষম করুন",
            lazyLoadingDesc: "দ্রুত স্টার্টআপের জন্য চাহিদা অনুযায়ী আইকন প্যাক লোড করুন",
            availablePacks: "উপলব্ধ আইকন প্যাক",
            coreIsoflow: "Core Isoflow (সর্বদা লোড)",
            alwaysEnabled: "সর্বদা সক্রিয়",
            awsPack: "AWS আইকন",
            gcpPack: "Google Cloud আইকন",
            azurePack: "Azure আইকন",
            kubernetesPack: "Kubernetes আইকন",
            loading: "লোড হচ্ছে...",
            loaded: "লোড করা হয়েছে",
            notLoaded: "লোড করা হয়নি",
            iconCount: "{count} আইকন",
            lazyLoadingDisabledNote: "লেজি লোডিং নিষ্ক্রিয়। সমস্ত আইকন প্যাক স্টার্টআপে লোড করা হয়।",
            note: "আইকন প্যাকগুলি আপনার প্রয়োজন অনুসারে সক্রিয় বা নিষ্ক্রিয় করা যেতে পারে। নিষ্ক্রিয় প্যাকগুলি মেমরি ব্যবহার হ্রাস করবে এবং কর্মক্ষমতা উন্নত করবে।"
        }
    },
    lazyLoadingWelcome: {
        title: "নতুন বৈশিষ্ট্য: লেজি লোডিং!",
        message: "হেই! জনপ্রিয় চাহিদার পরে, আমরা আইকনগুলির লেজি লোডিং প্রয়োগ করেছি, তাই এখন আপনি যদি অ-মানক আইকন প্যাক সক্ষম করতে চান তবে আপনি 'কনফিগারেশন' বিভাগে সেগুলি সক্ষম করতে পারেন।",
        configPath: "হ্যামবার্গার আইকনে ক্লিক করুন",
        configPath2: "কনফিগারেশন অ্যাক্সেস করতে উপরের বাম দিকে।",
        canDisable: "আপনি চাইলে এই আচরণ নিষ্ক্রিয় করতে পারেন।",
        signature: "-Stan"
    }
};
const bn_BD = bn_BD_locale;
const ru_RU_locale = {
    common: {
        exampleText: "Это пример текста"
    },
    mainMenu: {
        undo: "Отменить",
        redo: "Повторить",
        open: "Открыть",
        exportJson: "Экспортировать как JSON",
        exportCompactJson: "Экспортировать как компактный JSON",
        exportImage: "Экспортировать как изображение",
        clearCanvas: "Очистить холст",
        settings: "Настройки",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Горячие клавиши и справка",
        close: "Закрыть",
        keyboardShortcuts: "Горячие клавиши",
        mouseInteractions: "Взаимодействие с мышью",
        action: "Действие",
        shortcut: "Горячая клавиша",
        method: "Метод",
        description: "Описание",
        note: "Примечание:",
        noteContent: "Горячие клавиши отключены при вводе в полях ввода, текстовых областях или редактируемых элементах во избежание конфликтов.",
        undoAction: "Отменить",
        undoDescription: "Отменить последнее действие",
        redoAction: "Повторить",
        redoDescription: "Повторить последнее отмененное действие",
        redoAltAction: "Повторить (альтернатива)",
        redoAltDescription: "Альтернативная горячая клавиша для повтора",
        helpAction: "Справка",
        helpDescription: "Открыть диалог справки с горячими клавишами",
        zoomInAction: "Увеличить",
        zoomInShortcut: "Колесико мыши вверх",
        zoomInDescription: "Увеличить масштаб холста",
        zoomOutAction: "Уменьшить",
        zoomOutShortcut: "Колесико мыши вниз",
        zoomOutDescription: "Уменьшить масштаб холста",
        panCanvasAction: "Переместить холст",
        panCanvasShortcut: "Левая кнопка + перетаскивание",
        panCanvasDescription: "Переместить холст в режиме перемещения",
        contextMenuAction: "Контекстное меню",
        contextMenuShortcut: "Правая кнопка мыши",
        contextMenuDescription: "Открыть контекстное меню для элементов или пустого пространства",
        selectToolAction: "Инструмент выделения",
        selectToolShortcut: "Нажать кнопку Выделить",
        selectToolDescription: "Переключиться в режим выделения",
        panToolAction: "Инструмент перемещения",
        panToolShortcut: "Нажать кнопку Переместить",
        panToolDescription: "Переключиться в режим перемещения холста",
        addItemAction: "Добавить элемент",
        addItemShortcut: "Нажать кнопку Добавить элемент",
        addItemDescription: "Открыть выбор иконок для добавления новых элементов",
        drawRectangleAction: "Нарисовать прямоугольник",
        drawRectangleShortcut: "Нажать кнопку Прямоугольник",
        drawRectangleDescription: "Переключиться в режим рисования прямоугольников",
        createConnectorAction: "Создать соединитель",
        createConnectorShortcut: "Нажать кнопку Соединитель",
        createConnectorDescription: "Переключиться в режим соединителя",
        addTextAction: "Добавить текст",
        addTextShortcut: "Нажать кнопку Текст",
        addTextDescription: "Создать новое текстовое поле"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Совет: Создание соединителей",
        tipConnectorTools: "Совет: Инструменты соединителей",
        clickInstructionStart: "Нажмите",
        clickInstructionMiddle: "на первый узел или точку, затем",
        clickInstructionEnd: "на второй узел или точку, чтобы создать соединение.",
        nowClickTarget: "Теперь нажмите на цель, чтобы завершить соединение.",
        dragStart: "Перетащите",
        dragEnd: "от первого узла ко второму узлу, чтобы создать соединение.",
        rerouteStart: "Чтобы изменить маршрут соединителя,",
        rerouteMiddle: "нажмите левой кнопкой",
        rerouteEnd: "на любую точку вдоль линии соединителя и перетащите, чтобы создать или переместить опорные точки."
    },
    lassoHintTooltip: {
        tipLasso: "Совет: Выделение лассо",
        tipFreehandLasso: "Совет: Свободное выделение лассо",
        lassoDragStart: "Нажмите и перетащите",
        lassoDragEnd: "чтобы нарисовать прямоугольную область выделения вокруг элементов, которые вы хотите выбрать.",
        freehandDragStart: "Нажмите и перетащите",
        freehandDragMiddle: "чтобы нарисовать",
        freehandDragEnd: "произвольную форму",
        freehandComplete: "вокруг элементов. Отпустите, чтобы выбрать все элементы внутри формы.",
        moveStart: "После выделения",
        moveMiddle: "нажмите внутри выделения",
        moveEnd: "и перетащите, чтобы переместить все выделенные элементы вместе."
    },
    importHintTooltip: {
        title: "Импорт диаграмм",
        instructionStart: "Чтобы импортировать диаграммы, нажмите",
        menuButton: "кнопку меню",
        instructionMiddle: "(☰) в верхнем левом углу, затем выберите",
        openButton: "\"Открыть\"",
        instructionEnd: "чтобы загрузить файлы диаграмм."
    },
    connectorRerouteTooltip: {
        title: "Совет: Изменение маршрута соединителей",
        instructionStart: "После размещения соединителей вы можете изменить их маршрут по своему усмотрению.",
        instructionSelect: "Выберите соединитель",
        instructionMiddle: "сначала, затем",
        instructionClick: "нажмите на путь соединителя",
        instructionAnd: "и",
        instructionDrag: "перетащите",
        instructionEnd: "чтобы изменить его!"
    },
    connectorEmptySpaceTooltip: {
        message: "Чтобы подключить этот соединитель к узлу,",
        instruction: "щелкните левой кнопкой мыши на конце соединителя и перетащите его к нужному узлу."
    },
    settings: {
        zoom: {
            description: "Настройте поведение масштабирования при использовании колесика мыши.",
            zoomToCursor: "Масштабировать к курсору",
            zoomToCursorDesc: "При включении масштабирование центрируется на позиции курсора мыши. При выключении масштабирование центрируется на холсте."
        },
        hotkeys: {
            title: "Настройки горячих клавиш",
            profile: "Профиль горячих клавиш",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Без горячих клавиш",
            tool: "Инструмент",
            hotkey: "Горячая клавиша",
            toolSelect: "Выделить",
            toolPan: "Переместить",
            toolAddItem: "Добавить элемент",
            toolRectangle: "Прямоугольник",
            toolConnector: "Соединитель",
            toolText: "Текст",
            note: "Примечание: Горячие клавиши работают, когда вы не вводите текст в текстовых полях"
        },
        pan: {
            title: "Настройки перемещения",
            mousePanOptions: "Параметры перемещения мышью",
            emptyAreaClickPan: "Нажать и перетащить на пустой области",
            middleClickPan: "Средняя кнопка и перетаскивание",
            rightClickPan: "Правая кнопка и перетаскивание",
            ctrlClickPan: "Ctrl + нажатие и перетаскивание",
            altClickPan: "Alt + нажатие и перетаскивание",
            keyboardPanOptions: "Параметры перемещения клавиатурой",
            arrowKeys: "Клавиши стрелок",
            wasdKeys: "Клавиши WASD",
            ijklKeys: "Клавиши IJKL",
            keyboardPanSpeed: "Скорость перемещения клавиатурой",
            note: "Примечание: Параметры перемещения работают в дополнение к специальному инструменту перемещения"
        },
        connector: {
            title: "Настройки соединителя",
            connectionMode: "Режим создания соединения",
            clickMode: "Режим нажатия (рекомендуется)",
            clickModeDesc: "Нажмите на первый узел, затем нажмите на второй узел, чтобы создать соединение",
            dragMode: "Режим перетаскивания",
            dragModeDesc: "Нажмите и перетащите от первого узла ко второму узлу",
            note: "Примечание: Вы можете изменить эту настройку в любое время. Выбранный режим будет использоваться, когда инструмент соединителя активен."
        },
        iconPacks: {
            title: "Управление Пакетами Иконок",
            lazyLoading: "Включить Ленивую Загрузку",
            lazyLoadingDesc: "Загружать пакеты иконок по требованию для более быстрого запуска",
            availablePacks: "Доступные Пакеты Иконок",
            coreIsoflow: "Core Isoflow (Всегда Загружен)",
            alwaysEnabled: "Всегда включено",
            awsPack: "Иконки AWS",
            gcpPack: "Иконки Google Cloud",
            azurePack: "Иконки Azure",
            kubernetesPack: "Иконки Kubernetes",
            loading: "Загрузка...",
            loaded: "Загружено",
            notLoaded: "Не загружено",
            iconCount: "{count} иконок",
            lazyLoadingDisabledNote: "Ленивая загрузка отключена. Все пакеты иконок загружаются при запуске.",
            note: "Пакеты иконок могут быть включены или отключены в зависимости от ваших потребностей. Отключенные пакеты уменьшат использование памяти и улучшат производительность."
        }
    },
    lazyLoadingWelcome: {
        title: "Новая Функция: Ленивая Загрузка!",
        message: "Привет! По многочисленным просьбам мы реализовали Ленивую Загрузку иконок, поэтому теперь, если вы хотите включить нестандартные пакеты иконок, вы можете включить их в разделе 'Конфигурация'.",
        configPath: "Нажмите на иконку Гамбургер",
        configPath2: "в верхнем левом углу, чтобы получить доступ к Конфигурации.",
        canDisable: "Вы можете отключить это поведение, если хотите.",
        signature: "-Stan"
    }
};
const ru_RU = ru_RU_locale;
const pl_PL_locale = {
    common: {
        exampleText: "To jest przykładowy tekst"
    },
    mainMenu: {
        undo: "Cofnij",
        redo: "Ponów",
        open: "Otwórz",
        exportJson: "Eksportuj do JSON",
        exportCompactJson: "Eksportuj jako kompaktowy JSON",
        exportImage: "Eksportuj do obrazu",
        clearCanvas: "Wyczyść obszar roboczy",
        settings: "Ustawienia",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Skróty klawiaturowe i Pomoc",
        close: "Zamknij",
        keyboardShortcuts: "Skróty klawiaturowe",
        mouseInteractions: "Interakcje myszy",
        action: "Operacja",
        shortcut: "Skrót",
        method: "Metoda",
        description: "Opis",
        note: "Uwagi:",
        noteContent: "Skróty klawiaturowe są wyłączone podczas wpisywania danych w polach wprowadzania danych, obszarach tekstowych lub elementach z edytowalną treścią, aby zapobiec konfliktom.",
        undoAction: "Cofnij",
        undoDescription: "Cofnij do ostatniej operacji",
        redoAction: "Powtórz",
        redoDescription: "Ponów ostatnia operację",
        redoAltAction: "Powtórz (alternatywa)",
        redoAltDescription: "Alternatywny skrót do ponownego wykonania",
        helpAction: "Pomoc",
        helpDescription: "Otwórz okno dialogowe pomocy za pomocą skrótów klawiaturowych",
        zoomInAction: "Powiększ",
        zoomInShortcut: "Kółko myszy w górę",
        zoomInDescription: "Powiększ obszar roboczy",
        zoomOutAction: "Pomniejsz",
        zoomOutShortcut: "Kółko muszy w dół",
        zoomOutDescription: "Pomniejsz obszar roboczy",
        panCanvasAction: "Przesuwanie obszaru roboczego",
        panCanvasShortcut: "Kliknij lewym przyciskiem myszy + przeciągnij",
        panCanvasDescription: "Przesuwaj obszar roboczy w trybie przesuwania",
        contextMenuAction: "Menu kontekstowe",
        contextMenuShortcut: "Prawy przycisk myszy",
        contextMenuDescription: "Otwórz menu kontekstowe dla elementów lub pustej przestrzeni",
        selectToolAction: "Wybierz narzędzie",
        selectToolShortcut: "Kliknij przycisk Wybierz",
        selectToolDescription: "Przejdź do trybu wyboru",
        panToolAction: "Narzędzie przesuwania",
        panToolShortcut: "Kliknij przycisk „Przesuwania”",
        panToolDescription: "Przejdź do trybu przesuwania, aby przesuwać obszar roboczy",
        addItemAction: "Dodaj element",
        addItemShortcut: "Kliknij przycisk Dodaj element",
        addItemDescription: "Otwórz narzędzie do wyboru opcji, aby dodać nowe elementy.",
        drawRectangleAction: "Narysuj prostokąt",
        drawRectangleShortcut: "Kliknij przycisk Prostokąt",
        drawRectangleDescription: "Przejdź do trybu rysowania prostokątów",
        createConnectorAction: "Stwórz połączenie",
        createConnectorShortcut: "Kliknij przycisk Połączenie",
        createConnectorDescription: "Przełącz do trybu połączenia",
        addTextAction: "Dodaj Tekst",
        addTextShortcut: "Kliknij przycisk Tekst",
        addTextDescription: "Utwórz nowe pole tekstowe"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Wskazówka: Tworzenie połączeń",
        tipConnectorTools: "Wskazówka: Narzędzia do połączeń",
        clickInstructionStart: "Kliknij",
        clickInstructionMiddle: "w pierwszym węźle lub punkcie, a następnie",
        clickInstructionEnd: "na drugim węźle lub punkcie, aby utworzyć połączenie.",
        nowClickTarget: "Teraz kliknij na cel, aby zakończyć połączenie.",
        dragStart: "Przeciagnij",
        dragEnd: "od pierwszego węzła do drugiego węzła, aby utworzyć połączenie.",
        rerouteStart: "Aby zmienić trasę połączenia,",
        rerouteMiddle: "prawy przycisk myszy",
        rerouteEnd: "w dowolnym miejscu wzdłuż linii łącznika i przeciągnij, aby utworzyć lub przenieść punkty kotwiczenia."
    },
    lassoHintTooltip: {
        tipLasso: "Wskazówka: Zaznaczanie za pomocą narzędzia Lasso",
        tipFreehandLasso: "Wskazówka: Zaznaczanie narzędziem Lasso z wolnej ręki",
        lassoDragStart: "Kliknij i przeciągnij",
        lassoDragEnd: "aby narysować prostokątne pole wyboru wokół elementów, które chcesz zaznaczyć.",
        freehandDragStart: "Kliknij i przeciągnij",
        freehandDragMiddle: "aby rysować",
        freehandDragEnd: "dowolny kształt",
        freehandComplete: "wokół elementów. Zwolnij, aby zaznaczyć wszystkie elementy wewnątrz kształtu.",
        moveStart: "Po wybraniu",
        moveMiddle: "kliknij wewnątrz zaznaczenia,",
        moveEnd: "i przeciągnij, aby przenieść wszystkie zaznaczone elementy razem."
    },
    importHintTooltip: {
        title: "Importuj Diagramy",
        instructionStart: "Aby zaimportować diagramy, kliknij przycisk",
        menuButton: "Przycisk menu",
        instructionMiddle: "(☰) w lewym górnym rogu, a następnie wybierz",
        openButton: "\"Otwórz\"",
        instructionEnd: "aby załadować pliki diagramów."
    },
    connectorRerouteTooltip: {
        title: "Wskazówka: Zmiana trasy połączenia",
        instructionStart: "Po umieszczeniu połączenia można je dowolnie przekierowywać..",
        instructionSelect: "Wybierz połączenie",
        instructionMiddle: "następnie",
        instructionClick: "kliknij na ścieżkę połączenia",
        instructionAnd: "i",
        instructionDrag: "przesuń",
        instructionEnd: "aby zmienić!"
    },
    connectorEmptySpaceTooltip: {
        message: "Aby połączyć to połączenie z węzłem,",
        instruction: "kliknij lewym przyciskiem myszy koniec połączenia i przeciągnij go do żądanego węzła."
    },
    settings: {
        zoom: {
            description: "Skonfiguruj zachowanie powiększania podczas korzystania z kółka myszy.",
            zoomToCursor: "Powiększ do kursora",
            zoomToCursorDesc: "Po włączeniu funkcji powiększanie/pomniejszanie odbywa się w oparciu o położenie kursora myszy. Po wyłączeniu funkcji <strong>Powiększ do kursora</strong> odbywa się w oparciu o położenie obszaru roboczego."
        },
        hotkeys: {
            title: "Ustawienia skrótów klawiszowych",
            profile: "Profil skrótów klawiszowych",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "bez skrótów",
            tool: "Narzędzie",
            hotkey: "Skrót",
            toolSelect: "Wybór",
            toolPan: "Przesuwanie",
            toolAddItem: "Dodaj element",
            toolRectangle: "Prostokąt",
            toolConnector: "Połączenia",
            toolText: "Tekst",
            note: "Uwaga: Skróty klawiszowe działają, gdy nie wpisujesz tekstu w polach tekstowych."
        },
        pan: {
            title: "Ustawienia przesuwania",
            mousePanOptions: "Opcje przesuwania myszą",
            emptyAreaClickPan: "Kliknij i przesuń obszar",
            middleClickPan: "Kliknij środkowym przyciskiem myszy i przeciągnij",
            rightClickPan: "Kliknij prawym przyciskiem myszy i przeciągnij",
            ctrlClickPan: "Ctrl + kliknij i przeciągnij",
            altClickPan: "Alt + kliknij i przeciągnij",
            keyboardPanOptions: "Opcje przesuwania klawiaturą",
            arrowKeys: "Klawisze strzałek",
            wasdKeys: "Klawisze WASD",
            ijklKeys: "Klawisze IJKL",
            keyboardPanSpeed: "Szybkość przesuwu klawiatury",
            note: "Uwaga: Opcje przesuwania działają dodatkowo w stosunku do dedykowanego narzędzia przesuwania."
        },
        connector: {
            title: "Ustawienia połączeń",
            connectionMode: "Tryb tworzenia połączenia",
            clickMode: "Tryb kliknięcia (zalecany)",
            clickModeDesc: "Kliknij pierwszy węzeł, a następnie kliknij drugi węzeł, aby utworzyć połączenie.",
            dragMode: "Tryb przeciągania",
            dragModeDesc: "Kliknij i przeciągnij od pierwszego węzła do drugiego węzła.",
            note: "Uwaga: To ustawienie można zmienić w dowolnym momencie. Wybrany tryb będzie używany, gdy narzędzie Połączeń jest aktywne.."
        },
        iconPacks: {
            title: "Zarządzanie pakietami ikon",
            lazyLoading: "Włącz opóźnione ładowanie",
            lazyLoadingDesc: "Wczytuj pakiety ikon na żądanie, aby przyspieszyć uruchamianie",
            availablePacks: "Dostępne pakiety ikon",
            coreIsoflow: "Core Isoflow (Zawsze wczytane)",
            alwaysEnabled: "Zawsze włączone",
            awsPack: "AWS Icons",
            gcpPack: "Google Cloud Icons",
            azurePack: "Azure Icons",
            kubernetesPack: "Kubernetes Icons",
            loading: "Wczytywanie...",
            loaded: "Wczytane",
            notLoaded: "Niewczytane",
            iconCount: "{count} icon",
            lazyLoadingDisabledNote: "Opóźnione ładowanie jest wyłączone. Wszystkie pakiety ikon są ładowane podczas uruchamiania.",
            note: "Pakiety ikon można włączać lub wyłączać w zależności od potrzeb. Wyłączone pakiety zmniejszają zużycie pamięci i poprawiają wydajność."
        }
    },
    lazyLoadingWelcome: {
        title: "Nowa funkcja: Opóźnione ładowanie!",
        message: "Hej! W odpowiedzi na liczne prośby wprowadziliśmy funkcję opóźnionego ładowania ikon, więc teraz, jeśli chcesz włączyć niestandardowe pakiety ikon, możesz to zrobić w sekcji „Ustawienia”.",
        configPath: "Kliknij ikonę manu.",
        configPath2: "w lewym górnym rogu, aby uzyskać dostęp do ustawień.",
        canDisable: "Jeśli chcesz, możesz wyłączyć tę funkcję..",
        signature: "-Stan"
    }
};
const pl_PL = pl_PL_locale;
const id_ID_locale = {
    common: {
        exampleText: "Ini adalah contoh teks"
    },
    mainMenu: {
        undo: "Batalkan",
        redo: "Ulangi",
        open: "Buka",
        exportJson: "Ekspor sebagai JSON",
        exportCompactJson: "Ekspor sebagai JSON Ringkas",
        exportImage: "Ekspor sebagai gambar",
        clearCanvas: "Bersihkan kanvas",
        settings: "Pengaturan",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Pintasan Keyboard & Bantuan",
        close: "Tutup",
        keyboardShortcuts: "Pintasan Keyboard",
        mouseInteractions: "Interaksi Mouse",
        action: "Aksi",
        shortcut: "Pintasan",
        method: "Metode",
        description: "Deskripsi",
        note: "Catatan:",
        noteContent: "Pintasan keyboard dinonaktifkan saat mengetik di bidang input, area teks, atau elemen yang dapat diedit untuk mencegah konflik.",
        undoAction: "Batalkan",
        undoDescription: "Batalkan aksi terakhir",
        redoAction: "Ulangi",
        redoDescription: "Ulangi aksi terakhir yang dibatalkan",
        redoAltAction: "Ulangi (Alternatif)",
        redoAltDescription: "Pintasan alternatif untuk mengulangi",
        helpAction: "Bantuan",
        helpDescription: "Buka dialog bantuan dengan pintasan keyboard",
        zoomInAction: "Perbesar",
        zoomInShortcut: "Roda Mouse Naik",
        zoomInDescription: "Perbesar kanvas",
        zoomOutAction: "Perkecil",
        zoomOutShortcut: "Roda Mouse Turun",
        zoomOutDescription: "Perkecil kanvas",
        panCanvasAction: "Geser Kanvas",
        panCanvasShortcut: "Klik Kiri + Seret",
        panCanvasDescription: "Geser kanvas saat dalam mode Geser",
        contextMenuAction: "Menu Konteks",
        contextMenuShortcut: "Klik Kanan",
        contextMenuDescription: "Buka menu konteks untuk item atau ruang kosong",
        selectToolAction: "Alat Pilih",
        selectToolShortcut: "Klik tombol Pilih",
        selectToolDescription: "Beralih ke mode pemilihan",
        panToolAction: "Alat Geser",
        panToolShortcut: "Klik tombol Geser",
        panToolDescription: "Beralih ke mode geser untuk memindahkan kanvas",
        addItemAction: "Tambah Item",
        addItemShortcut: "Klik tombol Tambah item",
        addItemDescription: "Buka pemilih ikon untuk menambahkan item baru",
        drawRectangleAction: "Gambar Persegi Panjang",
        drawRectangleShortcut: "Klik tombol Persegi Panjang",
        drawRectangleDescription: "Beralih ke mode menggambar persegi panjang",
        createConnectorAction: "Buat Konektor",
        createConnectorShortcut: "Klik tombol Konektor",
        createConnectorDescription: "Beralih ke mode konektor",
        addTextAction: "Tambah Teks",
        addTextShortcut: "Klik tombol Teks",
        addTextDescription: "Buat kotak teks baru"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Tip: Membuat Konektor",
        tipConnectorTools: "Tip: Alat Konektor",
        clickInstructionStart: "Klik",
        clickInstructionMiddle: "pada node atau titik pertama, lalu",
        clickInstructionEnd: "pada node atau titik kedua untuk membuat koneksi.",
        nowClickTarget: "Sekarang klik pada target untuk menyelesaikan koneksi.",
        dragStart: "Seret",
        dragEnd: "dari node pertama ke node kedua untuk membuat koneksi.",
        rerouteStart: "Untuk mengubah rute konektor,",
        rerouteMiddle: "klik kiri",
        rerouteEnd: "pada titik mana pun di sepanjang garis konektor dan seret untuk membuat atau memindahkan titik jangkar."
    },
    lassoHintTooltip: {
        tipLasso: "Tip: Seleksi Lasso",
        tipFreehandLasso: "Tip: Seleksi Lasso Bebas",
        lassoDragStart: "Klik dan seret",
        lassoDragEnd: "untuk menggambar kotak seleksi persegi panjang di sekitar item yang ingin Anda pilih.",
        freehandDragStart: "Klik dan seret",
        freehandDragMiddle: "untuk menggambar",
        freehandDragEnd: "bentuk bebas",
        freehandComplete: "di sekitar item. Lepas untuk memilih semua item di dalam bentuk.",
        moveStart: "Setelah dipilih,",
        moveMiddle: "klik di dalam seleksi",
        moveEnd: "dan seret untuk memindahkan semua item yang dipilih bersama."
    },
    importHintTooltip: {
        title: "Impor Diagram",
        instructionStart: "Untuk mengimpor diagram, klik",
        menuButton: "tombol menu",
        instructionMiddle: "(☰) di pojok kiri atas, lalu pilih",
        openButton: "\"Buka\"",
        instructionEnd: "untuk memuat file diagram Anda."
    },
    connectorRerouteTooltip: {
        title: "Tip: Ubah Rute Konektor",
        instructionStart: "Setelah konektor Anda ditempatkan, Anda dapat mengubah rutenya sesuai keinginan.",
        instructionSelect: "Pilih konektor",
        instructionMiddle: "terlebih dahulu, lalu",
        instructionClick: "klik pada jalur konektor",
        instructionAnd: "dan",
        instructionDrag: "seret",
        instructionEnd: "untuk mengubahnya!"
    },
    connectorEmptySpaceTooltip: {
        message: "Untuk menghubungkan konektor ini ke node,",
        instruction: "klik kiri pada ujung konektor dan seret ke node yang diinginkan."
    },
    settings: {
        zoom: {
            description: "Konfigurasi perilaku zoom saat menggunakan roda mouse.",
            zoomToCursor: "Zoom ke Kursor",
            zoomToCursorDesc: "Saat diaktifkan, zoom masuk/keluar terpusat pada posisi kursor mouse. Saat dinonaktifkan, zoom terpusat pada kanvas."
        },
        hotkeys: {
            title: "Pengaturan Pintasan",
            profile: "Profil Pintasan",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Tidak Ada Pintasan",
            tool: "Alat",
            hotkey: "Pintasan",
            toolSelect: "Pilih",
            toolPan: "Geser",
            toolAddItem: "Tambah Item",
            toolRectangle: "Persegi Panjang",
            toolConnector: "Konektor",
            toolText: "Teks",
            note: "Catatan: Pintasan berfungsi saat tidak mengetik di bidang teks"
        },
        pan: {
            title: "Pengaturan Geser",
            mousePanOptions: "Opsi Geser Mouse",
            emptyAreaClickPan: "Klik dan seret pada area kosong",
            middleClickPan: "Klik tengah dan seret",
            rightClickPan: "Klik kanan dan seret",
            ctrlClickPan: "Ctrl + klik dan seret",
            altClickPan: "Alt + klik dan seret",
            keyboardPanOptions: "Opsi Geser Keyboard",
            arrowKeys: "Tombol panah",
            wasdKeys: "Tombol WASD",
            ijklKeys: "Tombol IJKL",
            keyboardPanSpeed: "Kecepatan Geser Keyboard",
            note: "Catatan: Opsi geser berfungsi selain alat Geser khusus"
        },
        connector: {
            title: "Pengaturan Konektor",
            connectionMode: "Mode Pembuatan Koneksi",
            clickMode: "Mode Klik (Direkomendasikan)",
            clickModeDesc: "Klik node pertama, lalu klik node kedua untuk membuat koneksi",
            dragMode: "Mode Seret",
            dragModeDesc: "Klik dan seret dari node pertama ke node kedua",
            note: "Catatan: Anda dapat mengubah pengaturan ini kapan saja. Mode yang dipilih akan digunakan saat alat Konektor aktif."
        },
        iconPacks: {
            title: "Manajemen Paket Ikon",
            lazyLoading: "Aktifkan Lazy Loading",
            lazyLoadingDesc: "Muat paket ikon sesuai permintaan untuk startup yang lebih cepat",
            availablePacks: "Paket Ikon Tersedia",
            coreIsoflow: "Core Isoflow (Selalu Dimuat)",
            alwaysEnabled: "Selalu diaktifkan",
            awsPack: "Ikon AWS",
            gcpPack: "Ikon Google Cloud",
            azurePack: "Ikon Azure",
            kubernetesPack: "Ikon Kubernetes",
            loading: "Memuat...",
            loaded: "Dimuat",
            notLoaded: "Tidak dimuat",
            iconCount: "{count} ikon",
            lazyLoadingDisabledNote: "Lazy loading dinonaktifkan. Semua paket ikon dimuat saat startup.",
            note: "Paket ikon dapat diaktifkan atau dinonaktifkan sesuai kebutuhan Anda. Paket yang dinonaktifkan akan mengurangi penggunaan memori dan meningkatkan performa."
        }
    },
    lazyLoadingWelcome: {
        title: "Fitur Baru: Lazy Loading!",
        message: "Hai! Setelah banyak permintaan, kami telah mengimplementasikan Lazy Loading ikon, jadi sekarang jika Anda ingin mengaktifkan paket ikon non-standar, Anda dapat mengaktifkannya di bagian 'Konfigurasi'.",
        configPath: "Klik pada ikon Hamburger",
        configPath2: "di kiri atas untuk mengakses Konfigurasi.",
        canDisable: "Anda dapat menonaktifkan perilaku ini jika diinginkan.",
        signature: "-Stan"
    }
};
const id_ID = id_ID_locale;
const it_IT_locale = {
    common: {
        exampleText: "Questo è un testo di esempio"
    },
    mainMenu: {
        undo: "Annulla",
        redo: "Ripeti",
        open: "Apri",
        exportJson: "Esporta come JSON",
        exportCompactJson: "Esporta come JSON compatto",
        exportImage: "Esporta come immagine",
        clearCanvas: "Pulisci la tela",
        settings: "Impostazioni",
        gitHub: "GitHub"
    },
    helpDialog: {
        title: "Scorciatoie da tastiera e aiuto",
        close: "Chiudi",
        keyboardShortcuts: "Scorciatoie da tastiera",
        mouseInteractions: "Interazioni del mouse",
        action: "Azione",
        shortcut: "Scorciatoia",
        method: "Metodo",
        description: "Descrizione",
        note: "Nota:",
        noteContent: "Le scorciatoie da tastiera sono disattivate durante la digitazione in campi di testo o elementi modificabili per evitare conflitti.",
        undoAction: "Annulla",
        undoDescription: "Annulla l'ultima azione",
        redoAction: "Ripeti",
        redoDescription: "Ripeti l'ultima azione annullata",
        redoAltAction: "Ripeti (Alternativa)",
        redoAltDescription: "Scorciatoia alternativa per ripetere",
        helpAction: "Aiuto",
        helpDescription: "Apri la finestra di aiuto con le scorciatoie da tastiera",
        zoomInAction: "Ingrandisci",
        zoomInShortcut: "Rotella del mouse su",
        zoomInDescription: "Ingrandisci la tela",
        zoomOutAction: "Rimpicciolisci",
        zoomOutShortcut: "Rotella del mouse giù",
        zoomOutDescription: "Rimpicciolisci la tela",
        panCanvasAction: "Sposta la tela",
        panCanvasShortcut: "Clic sinistro + trascina",
        panCanvasDescription: "Muovi la tela in modalità panoramica",
        contextMenuAction: "Menu contestuale",
        contextMenuShortcut: "Tasto destro",
        contextMenuDescription: "Apri il menu contestuale per elementi o spazio vuoto",
        selectToolAction: "Strumento Selezione",
        selectToolShortcut: "Clicca il pulsante Selezione",
        selectToolDescription: "Passa alla modalità selezione",
        panToolAction: "Strumento Panoramica",
        panToolShortcut: "Clicca il pulsante Panoramica",
        panToolDescription: "Passa alla modalità panoramica per spostare la tela",
        addItemAction: "Aggiungi elemento",
        addItemShortcut: "Clicca il pulsante Aggiungi elemento",
        addItemDescription: "Apri il selettore di icone per aggiungere nuovi elementi",
        drawRectangleAction: "Disegna rettangolo",
        drawRectangleShortcut: "Clicca il pulsante Rettangolo",
        drawRectangleDescription: "Passa alla modalità disegno rettangolo",
        createConnectorAction: "Crea connettore",
        createConnectorShortcut: "Clicca il pulsante Connettore",
        createConnectorDescription: "Passa alla modalità connettore",
        addTextAction: "Aggiungi testo",
        addTextShortcut: "Clicca il pulsante Testo",
        addTextDescription: "Crea una nuova casella di testo"
    },
    connectorHintTooltip: {
        tipCreatingConnectors: "Suggerimento: Creazione connettori",
        tipConnectorTools: "Suggerimento: Strumenti connettore",
        clickInstructionStart: "Clicca",
        clickInstructionMiddle: "sul primo nodo o punto, poi",
        clickInstructionEnd: "sul secondo nodo o punto per creare una connessione.",
        nowClickTarget: "Ora clicca sull'obiettivo per completare la connessione.",
        dragStart: "Trascina",
        dragEnd: "dal primo nodo al secondo nodo per creare una connessione.",
        rerouteStart: "Per riorientare un connettore,",
        rerouteMiddle: "clicca con il tasto sinistro",
        rerouteEnd: "su un punto qualsiasi lungo la linea del connettore e trascina per creare o spostare i punti di ancoraggio."
    },
    lassoHintTooltip: {
        tipLasso: "Suggerimento: Selezione Lasso",
        tipFreehandLasso: "Suggerimento: Selezione Lasso a mano libera",
        lassoDragStart: "Clicca e trascina",
        lassoDragEnd: "per disegnare un riquadro di selezione rettangolare attorno agli elementi da selezionare.",
        freehandDragStart: "Clicca e trascina",
        freehandDragMiddle: "per disegnare una",
        freehandDragEnd: "forma libera",
        freehandComplete: "attorno agli elementi. Rilascia per selezionare tutti gli elementi all'interno della forma.",
        moveStart: "Una volta selezionati,",
        moveMiddle: "clicca all'interno della selezione",
        moveEnd: "e trascina per muovere tutti gli elementi selezionati insieme."
    },
    importHintTooltip: {
        title: "Importa diagrammi",
        instructionStart: "Per importare diagrammi, clicca sul",
        menuButton: "pulsante del menu",
        instructionMiddle: "(☰) in alto a sinistra, poi seleziona",
        openButton: "\"Apri\"",
        instructionEnd: "per caricare i tuoi file di diagramma."
    },
    connectorRerouteTooltip: {
        title: "Suggerimento: Riorienta connettori",
        instructionStart: "Una volta posizionati i connettori, puoi riorientarli come preferisci.",
        instructionSelect: "Seleziona prima il connettore,",
        instructionMiddle: "poi",
        instructionClick: "clicca sul percorso del connettore",
        instructionAnd: "e",
        instructionDrag: "trascina",
        instructionEnd: "per modificarlo!"
    },
    connectorEmptySpaceTooltip: {
        message: "Per collegare questo connettore a un nodo,",
        instruction: "clicca con il tasto sinistro sulla fine del connettore e trascinalo sul nodo desiderato."
    },
    settings: {
        zoom: {
            description: "Configura il comportamento dello zoom quando si usa la rotella del mouse.",
            zoomToCursor: "Zoom sul cursore",
            zoomToCursorDesc: "Se abilitato, ingrandisci o riduci centrando sul cursore del mouse. Se disabilitato, lo zoom è centrato sulla tela."
        },
        hotkeys: {
            title: "Impostazioni scorciatoie",
            profile: "Profilo scorciatoie",
            profileQwerty: "QWERTY (Q, W, E, R, T, Y)",
            profileSmnrct: "SMNRCT (S, M, N, R, C, T)",
            profileNone: "Nessuna scorciatoia",
            tool: "Strumento",
            hotkey: "Scorciatoia",
            toolSelect: "Seleziona",
            toolPan: "Panoramica",
            toolAddItem: "Aggiungi elemento",
            toolRectangle: "Rettangolo",
            toolConnector: "Connettore",
            toolText: "Testo",
            note: "Nota: Le scorciatoie funzionano quando non stai digitando nei campi di testo"
        },
        pan: {
            title: "Impostazioni Panoramica",
            mousePanOptions: "Opzioni panoramica con mouse",
            emptyAreaClickPan: "Clicca e trascina su un'area vuota",
            middleClickPan: "Clic centrale e trascina",
            rightClickPan: "Clic destro e trascina",
            ctrlClickPan: "Ctrl + clic e trascina",
            altClickPan: "Alt + clic e trascina",
            keyboardPanOptions: "Opzioni panoramica con tastiera",
            arrowKeys: "Tasti freccia",
            wasdKeys: "Tasti WASD",
            ijklKeys: "Tasti IJKL",
            keyboardPanSpeed: "Velocità panoramica tastiera",
            note: "Nota: Le opzioni di panoramica funzionano insieme allo strumento Panoramica dedicato"
        },
        connector: {
            title: "Impostazioni Connettore",
            connectionMode: "Modalità creazione connessione",
            clickMode: "Modalità clic (consigliata)",
            clickModeDesc: "Clicca sul primo nodo, poi sul secondo per creare una connessione",
            dragMode: "Modalità trascinamento",
            dragModeDesc: "Clicca e trascina dal primo nodo al secondo per creare una connessione",
            note: "Nota: Puoi modificare questa impostazione in qualsiasi momento. La modalità selezionata verrà usata quando lo strumento Connettore è attivo."
        },
        iconPacks: {
            title: "Gestione pacchetti di icone",
            lazyLoading: "Abilita caricamento ritardato (Lazy Loading)",
            lazyLoadingDesc: "Carica i pacchetti di icone su richiesta per un avvio più rapido",
            availablePacks: "Pacchetti di icone disponibili",
            coreIsoflow: "Isoflow di base (sempre caricato)",
            alwaysEnabled: "Sempre abilitato",
            awsPack: "Icone AWS",
            gcpPack: "Icone Google Cloud",
            azurePack: "Icone Azure",
            kubernetesPack: "Icone Kubernetes",
            loading: "Caricamento...",
            loaded: "Caricato",
            notLoaded: "Non caricato",
            iconCount: "{count} icone",
            lazyLoadingDisabledNote: "Il caricamento ritardato è disabilitato. Tutti i pacchetti di icone vengono caricati all'avvio.",
            note: "I pacchetti di icone possono essere abilitati o disabilitati in base alle tue esigenze. I pacchetti disabilitati riducono l'uso di memoria e migliorano le prestazioni."
        }
    },
    lazyLoadingWelcome: {
        title: "Nuova funzione: Lazy Loading!",
        message: "Ciao! Su grande richiesta, abbiamo implementato il caricamento ritardato (Lazy Loading) delle icone. Ora, se desideri abilitare pacchetti di icone non standard, puoi farlo nella sezione 'Configurazione'.",
        configPath: "Clicca sull'icona dell'hamburger",
        configPath2: "in alto a sinistra per accedere alla Configurazione.",
        canDisable: "Puoi disattivare questo comportamento se lo desideri.",
        signature: "-Stan"
    }
};
const it_IT = it_IT_locale;
const locales = {
    'en-US': en_US,
    'zh-CN': zh_CN,
    'es-ES': es_ES,
    'pt-BR': pt_BR,
    'fr-FR': fr_FR,
    'hi-IN': hi_IN,
    'bn-BD': bn_BD,
    'ru-RU': ru_RU,
    'pl-PL': pl_PL,
    'id-ID': id_ID,
    'it-IT': it_IT
};
const i18n = locales;
const version = "1.9.2";
exports.INITIAL_DATA = __webpack_exports__.INITIAL_DATA;
exports.INITIAL_SCENE_STATE = __webpack_exports__.INITIAL_SCENE_STATE;
exports.Isoflow = __webpack_exports__.Isoflow;
exports.allLocales = __webpack_exports__.allLocales;
exports.anchorSchema = __webpack_exports__.anchorSchema;
exports.colorSchema = __webpack_exports__.colorSchema;
exports.colorsSchema = __webpack_exports__.colorsSchema;
exports.connectorLabelSchema = __webpack_exports__.connectorLabelSchema;
exports.connectorLineTypeOptions = __webpack_exports__.connectorLineTypeOptions;
exports.connectorSchema = __webpack_exports__.connectorSchema;
exports.connectorStyleOptions = __webpack_exports__.connectorStyleOptions;
exports["default"] = __webpack_exports__["default"];
exports.enUS = __webpack_exports__.enUS;
exports.iconSchema = __webpack_exports__.iconSchema;
exports.iconsSchema = __webpack_exports__.iconsSchema;
exports.modelItemSchema = __webpack_exports__.modelItemSchema;
exports.modelItemsSchema = __webpack_exports__.modelItemsSchema;
exports.modelSchema = __webpack_exports__.modelSchema;
exports.rectangleSchema = __webpack_exports__.rectangleSchema;
exports.reducers = __webpack_exports__.reducers;
exports.textBoxSchema = __webpack_exports__.textBoxSchema;
exports.useIsoflow = __webpack_exports__.useIsoflow;
exports.version = __webpack_exports__.version;
exports.viewItemSchema = __webpack_exports__.viewItemSchema;
exports.viewSchema = __webpack_exports__.viewSchema;
exports.viewsSchema = __webpack_exports__.viewsSchema;
exports.zhCN = __webpack_exports__.zhCN;
for(var __rspack_i in __webpack_exports__)if (-1 === [
    "INITIAL_DATA",
    "INITIAL_SCENE_STATE",
    "Isoflow",
    "allLocales",
    "anchorSchema",
    "colorSchema",
    "colorsSchema",
    "connectorLabelSchema",
    "connectorLineTypeOptions",
    "connectorSchema",
    "connectorStyleOptions",
    "default",
    "enUS",
    "iconSchema",
    "iconsSchema",
    "modelItemSchema",
    "modelItemsSchema",
    "modelSchema",
    "rectangleSchema",
    "reducers",
    "textBoxSchema",
    "useIsoflow",
    "version",
    "viewItemSchema",
    "viewSchema",
    "viewsSchema",
    "zhCN"
].indexOf(__rspack_i)) exports[__rspack_i] = __webpack_exports__[__rspack_i];
Object.defineProperty(exports, '__esModule', {
    value: true
});
