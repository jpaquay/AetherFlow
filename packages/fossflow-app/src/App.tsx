import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { Isoflow } from 'fossflow';
import { flattenCollections } from '@isoflow/isopacks/dist/utils';
import isoflowIsopack from '@isoflow/isopacks/dist/isoflow';
import { useTranslation, Trans } from 'react-i18next';
import {
  DiagramData,
  mergeDiagramData,
  extractSavableData
} from './diagramUtils';
import { storageManager, UnauthorizedError } from './services/storageService';
import ChangeLanguage from './components/ChangeLanguage';
import { allLocales } from 'fossflow';
import { useIconPackManager, IconPackName } from './services/iconPackManager';
import { ToastProvider, useToast } from './components/Toast/ToastProvider';
import { Dialog } from './components/Dialog/Dialog';
import './App.css';
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom';

// Dialogs are only reachable behind an explicit user action, so keep them out
// of the initial bundle.
const StorageManager = lazy(() => {
  return import('./StorageManager').then((m) => {
    return { default: m.StorageManager };
  });
});
const DiagramManager = lazy(() => {
  return import('./components/DiagramManager').then((m) => {
    return { default: m.DiagramManager };
  });
});

// Load core isoflow icons (always loaded)
const coreIcons = flattenCollections([isoflowIsopack]);

interface SavedDiagram {
  id: string;
  name: string;
  data: any;
  createdAt: string;
  updatedAt: string;
}

function App() {
  // Get base path from PUBLIC_URL, ensure no trailing slash for React Router
  const publicUrl = process.env.PUBLIC_URL || '';
  // React Router basename should not have trailing slash
  const basename = publicUrl ? (publicUrl.endsWith('/') ? publicUrl.slice(0, -1) : publicUrl) : '/';

  return (
    <ToastProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/" element={<EditorPage />} />
          <Route path="/display/:readonlyDiagramId" element={<EditorPage />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

function EditorPage() {
  // Initialize icon pack manager with core icons
  const iconPackManager = useIconPackManager(coreIcons);
  const { readonlyDiagramId } = useParams<{ readonlyDiagramId: string }>();
  const { showToast, confirm } = useToast();

  const [diagrams, setDiagrams] = useState<SavedDiagram[]>([]);
  const [currentDiagram, setCurrentDiagram] = useState<SavedDiagram | null>(
    null
  );
  const [diagramName, setDiagramName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLoadDialog, setShowLoadDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [fossflowKey, setFossflowKey] = useState(0); // Key to force re-render of FossFLOW
  const [currentModel, setCurrentModel] = useState<DiagramData | null>(null); // Store current model state
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastAutoSave, setLastAutoSave] = useState<Date | null>(null);
  const [showStorageManager, setShowStorageManager] = useState(false);
  const [showDiagramManager, setShowDiagramManager] = useState(false);
  const [serverStorageAvailable, setServerStorageAvailable] = useState(false);
  const isReadonlyUrl =
    window.location.pathname.startsWith('/display/') && readonlyDiagramId;

  // Initialize with empty diagram data
  // Create default colors for connectors
  const defaultColors = [
    { id: 'blue', value: '#0066cc' },
    { id: 'green', value: '#00aa00' },
    { id: 'red', value: '#cc0000' },
    { id: 'orange', value: '#ff9900' },
    { id: 'purple', value: '#9900cc' },
    { id: 'black', value: '#000000' },
    { id: 'gray', value: '#666666' }
  ];

  const [diagramData, setDiagramData] = useState<DiagramData>(() => {
    // Initialize with last opened data if available
    const lastOpenedData = localStorage.getItem('fossflow-last-opened-data');
    if (lastOpenedData) {
      try {
        const data = JSON.parse(lastOpenedData);
        const importedIcons = (data.icons || []).filter((icon: any) => {
          return icon.collection === 'imported';
        });
        const mergedIcons = [...coreIcons, ...importedIcons];
        return {
          ...data,
          icons: mergedIcons,
          colors: data.colors?.length ? data.colors : defaultColors,
          fitToScreen: data.fitToScreen !== false
        };
      } catch (e) {
        console.error('Failed to load last opened data:', e);
      }
    }

    // Default state if no saved data
    return {
      title: 'Untitled Diagram',
      icons: coreIcons,
      colors: defaultColors,
      items: [],
      views: [],
      fitToScreen: true
    };
  });

  // Check for server storage availability
  useEffect(() => {
    storageManager
      .initialize()
      .then(() => {
        setServerStorageAvailable(storageManager.isServerStorage());
      })
      .catch(console.error);
  }, []);

  // Check if readonlyDiagramId exists - if exists, load diagram in view-only mode
  useEffect(() => {
    if (!isReadonlyUrl || !serverStorageAvailable) return;
    const loadReadonlyDiagram = async () => {
      try {
        const storage = storageManager.getStorage();
        // Single round trip: the diagram document already carries its title,
        // so there is no need to fetch and scan the whole listing first.
        const data = await storage.loadDiagram(readonlyDiagramId);
        const readonlyDiagram: SavedDiagram = {
          id: readonlyDiagramId,
          name: data.title || 'Readonly Diagram',
          data: data,
          createdAt: new Date().toISOString(),
          updatedAt:
            (data as any).lastModified || new Date().toISOString()
        };
        await loadDiagram(readonlyDiagram, true);
      } catch (error) {
        showToast(
          error instanceof UnauthorizedError
            ? t('alert.unauthorized')
            : t('dialog.readOnly.failed'),
          { variant: 'error' }
        );
      }
    };
    loadReadonlyDiagram();
  }, [readonlyDiagramId, serverStorageAvailable]);

  // Update diagramData when loaded icons change
  useEffect(() => {
    setDiagramData((prev) => {
      return {
        ...prev,
        icons: [
          ...iconPackManager.loadedIcons,
          ...(prev.icons || []).filter((icon) => {
            return icon.collection === 'imported';
          })
        ]
      };
    });
  }, [iconPackManager.loadedIcons]);

  // Load diagrams from localStorage on component mount
  useEffect(() => {
    const savedDiagrams = localStorage.getItem('fossflow-diagrams');
    if (savedDiagrams) {
      setDiagrams(JSON.parse(savedDiagrams));
    }

    // Load last opened diagram metadata (data is already loaded in state initialization)
    const lastOpenedId = localStorage.getItem('fossflow-last-opened');

    if (lastOpenedId && savedDiagrams) {
      try {
        const allDiagrams = JSON.parse(savedDiagrams);
        const lastDiagram = allDiagrams.find((d: SavedDiagram) => {
          return d.id === lastOpenedId;
        });
        if (lastDiagram) {
          setCurrentDiagram(lastDiagram);
          setDiagramName(lastDiagram.name);
          // Also set currentModel to match diagramData
          setCurrentModel(diagramData);
        }
      } catch (e) {
        console.error('Failed to restore last diagram metadata:', e);
      }
    }
  }, [diagramData]);

  // Save diagrams to localStorage whenever they change
  useEffect(() => {
    try {
      // Store diagrams without the full icon data
      const diagramsToStore = diagrams.map((d) => {
        return {
          ...d,
          data: {
            ...d.data,
            icons: [] // Don't store icons with each diagram
          }
        };
      });
      localStorage.setItem(
        'fossflow-diagrams',
        JSON.stringify(diagramsToStore)
      );
    } catch (e) {
      if (e instanceof DOMException && e.name === 'QuotaExceededError') {
        showToast(t('alert.quotaExceeded'), {
          variant: 'error',
          action: {
            label: t('nav.manageStorage'),
            onClick: () => {
              return setShowStorageManager(true);
            }
          }
        });
      } else {
        showToast(t('alert.saveFailed'), { variant: 'error' });
      }
    }
  }, [diagrams]);

  const saveDiagram = async () => {
    if (!diagramName.trim()) {
      showToast(t('alert.enterDiagramName'), { variant: 'warning' });
      return;
    }

    // Check if a diagram with this name already exists (excluding current)
    const existingDiagram = diagrams.find((d) => {
      return d.name === diagramName.trim() && d.id !== currentDiagram?.id;
    });

    if (existingDiagram) {
      const confirmOverwrite = await confirm({
        title: t('alert.diagramExistsTitle'),
        message: t('alert.diagramExists', { name: diagramName }),
        confirmLabel: t('dialog.save.btnSave'),
        cancelLabel: t('dialog.save.btnCancel')
      });
      if (!confirmOverwrite) {
        return;
      }
    }

    // Construct save data - include only imported icons
    const importedIcons = (
      currentModel?.icons ||
      diagramData.icons ||
      []
    ).filter((icon) => {
      return icon.collection === 'imported';
    });

    const savedData = {
      title: diagramName,
      icons: importedIcons, // Save only imported icons with diagram
      colors: currentModel?.colors || diagramData.colors || [],
      items: currentModel?.items || diagramData.items || [],
      views: currentModel?.views || diagramData.views || [],
      fitToScreen: true
    };

    const newDiagram: SavedDiagram = {
      id: currentDiagram?.id || Date.now().toString(),
      name: diagramName,
      data: savedData,
      createdAt: currentDiagram?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (currentDiagram) {
      // Update existing diagram
      setDiagrams(
        diagrams.map((d) => {
          return d.id === currentDiagram.id ? newDiagram : d;
        })
      );
    } else if (existingDiagram) {
      // Replace existing diagram with same name
      setDiagrams(
        diagrams.map((d) => {
          return d.id === existingDiagram.id
            ? {
                ...newDiagram,
                id: existingDiagram.id,
                createdAt: existingDiagram.createdAt
              }
            : d;
        })
      );
      newDiagram.id = existingDiagram.id;
      newDiagram.createdAt = existingDiagram.createdAt;
    } else {
      // Add new diagram
      setDiagrams([...diagrams, newDiagram]);
    }

    setCurrentDiagram(newDiagram);
    setShowSaveDialog(false);
    setHasUnsavedChanges(false);
    setLastAutoSave(new Date());

    // Save as last opened
    try {
      localStorage.setItem('fossflow-last-opened', newDiagram.id);
      localStorage.setItem(
        'fossflow-last-opened-data',
        JSON.stringify(newDiagram.data)
      );
    } catch (e) {
      if (e instanceof DOMException && e.name === 'QuotaExceededError') {
        showToast(t('alert.storageFull'), { variant: 'error' });
        setShowStorageManager(true);
      } else {
        showToast(t('alert.saveFailed'), { variant: 'error' });
      }
    }
  };

  const loadDiagram = async (
    diagram: SavedDiagram,
    skipUnsavedCheck = false
  ) => {
    if (!skipUnsavedCheck && hasUnsavedChanges) {
      const discard = await confirm({
        title: t('alert.unsavedChangesTitle'),
        message: t('alert.unsavedChanges'),
        confirmLabel: t('alert.btnDiscard'),
        cancelLabel: t('dialog.save.btnCancel'),
        destructive: true
      });
      if (!discard) return;
    }

    // Auto-detect and load required icon packs
    await iconPackManager.loadPacksForDiagram(diagram.data.items || []);

    // Merge imported icons with loaded icon set
    const importedIcons = (diagram.data.icons || []).filter((icon: any) => {
      return icon.collection === 'imported';
    });
    const mergedIcons = [...iconPackManager.loadedIcons, ...importedIcons];
    const dataWithIcons = {
      ...diagram.data,
      icons: mergedIcons
    };

    setCurrentDiagram(diagram);
    setDiagramName(diagram.name);
    setDiagramData(dataWithIcons);
    setCurrentModel(dataWithIcons);
    setFossflowKey((prev) => {
      return prev + 1;
    }); // Force re-render of FossFLOW
    setShowLoadDialog(false);
    setHasUnsavedChanges(false);

    // Save as last opened (without icons)
    try {
      localStorage.setItem('fossflow-last-opened', diagram.id);
      localStorage.setItem(
        'fossflow-last-opened-data',
        JSON.stringify(diagram.data)
      );
    } catch (e) {
      console.error('Failed to save last opened:', e);
    }
  };

  const deleteDiagram = async (id: string) => {
    const doomed = diagrams.find((d) => {
      return d.id === id;
    });
    if (!doomed) return;

    const confirmed = await confirm({
      title: t('alert.confirmDeleteTitle', { name: doomed.name }),
      message: t('alert.confirmDelete'),
      confirmLabel: t('dialog.load.btnDelete'),
      cancelLabel: t('dialog.save.btnCancel'),
      destructive: true
    });
    if (!confirmed) return;

    const wasCurrent = currentDiagram?.id === id;
    setDiagrams(
      diagrams.filter((d) => {
        return d.id !== id;
      })
    );
    if (wasCurrent) {
      setCurrentDiagram(null);
      setDiagramName('');
    }

    // Deletion is recoverable for as long as the toast is on screen.
    showToast(t('alert.diagramDeleted', { name: doomed.name }), {
      variant: 'info',
      duration: 10000,
      action: {
        label: t('alert.btnUndo'),
        onClick: () => {
          setDiagrams((prev) => {
            return prev.some((d) => {
              return d.id === doomed.id;
            })
              ? prev
              : [...prev, doomed];
          });
          if (wasCurrent) {
            setCurrentDiagram(doomed);
            setDiagramName(doomed.name);
          }
        }
      }
    });
  };

  const newDiagram = async () => {
    const message = hasUnsavedChanges
      ? t('alert.unsavedChangesExport')
      : t('alert.createNewDiagram');

    const confirmed = await confirm({
      title: t('nav.newDiagram'),
      message,
      confirmLabel: t('nav.newDiagram'),
      cancelLabel: t('dialog.save.btnCancel'),
      destructive: hasUnsavedChanges
    });

    if (confirmed) {
      const emptyDiagram: DiagramData = {
        title: 'Untitled Diagram',
        icons: iconPackManager.loadedIcons, // Use currently loaded icons
        colors: defaultColors,
        items: [],
        views: [],
        fitToScreen: true
      };
      setCurrentDiagram(null);
      setDiagramName('');
      setDiagramData(emptyDiagram);
      setCurrentModel(emptyDiagram); // Reset current model too
      setFossflowKey((prev) => {
        return prev + 1;
      }); // Force re-render of FossFLOW
      setHasUnsavedChanges(false);

      // Clear last opened
      localStorage.removeItem('fossflow-last-opened');
      localStorage.removeItem('fossflow-last-opened-data');
    }
  };

  const handleModelUpdated = (model: any) => {
    // Store the current model state whenever it updates
    // The model from Isoflow contains the COMPLETE state including all icons

    // Simply store the complete model as-is since it has everything
    const updatedModel = {
      title: model.title || diagramName || 'Untitled',
      icons: model.icons || [], // This already includes ALL icons (default + imported)
      colors: model.colors || defaultColors,
      items: model.items || [],
      views: model.views || [],
      fitToScreen: true
    };

    setCurrentModel(updatedModel);
    setDiagramData(updatedModel);

    if (!isReadonlyUrl) {
      setHasUnsavedChanges(true);
    }
  };

  const exportDiagram = () => {
    // Use the most recent model data - prefer currentModel as it gets updated by handleModelUpdated
    const modelToExport = currentModel || diagramData;

    // Get ALL icons from the current model (which includes both default and imported)
    const allModelIcons = modelToExport.icons || [];

    // For safety, also check diagramData for any imported icons not in currentModel
    const diagramImportedIcons = (diagramData.icons || []).filter((icon) => {
      return icon.collection === 'imported';
    });

    // Create a map to deduplicate icons by ID, preferring the ones from currentModel
    const iconMap = new Map();

    // First add all icons from the model (includes defaults + imported)
    allModelIcons.forEach((icon) => {
      iconMap.set(icon.id, icon);
    });

    // Then add any imported icons from diagramData that might be missing
    diagramImportedIcons.forEach((icon) => {
      if (!iconMap.has(icon.id)) {
        iconMap.set(icon.id, icon);
      }
    });

    // Get all unique icons
    const allIcons = Array.from(iconMap.values());

    const exportData = {
      title: diagramName || modelToExport.title || 'Exported Diagram',
      icons: allIcons, // Include ALL icons (default + imported) for portability
      colors: modelToExport.colors || [],
      items: modelToExport.items || [],
      views: modelToExport.views || [],
      fitToScreen: true
    };

    const jsonString = JSON.stringify(exportData, null, 2);

    // Create a blob and download link
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagramName || 'diagram'}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setShowExportDialog(false);
    setHasUnsavedChanges(false); // Mark as saved after export
  };

  const handleDiagramManagerLoad = async (id: string, data: any) => {
    console.log(`App: handleDiagramManagerLoad called for diagram ${id}`);

    /**
     * Icon Persistence Strategy:
     *
     * NEW BEHAVIOR (after this fix):
     * - Server storage saves ALL icons (default collections + imported custom icons)
     * - When loading, if we detect default collection icons, use ALL icons from server
     * - This preserves imported custom icons without data loss
     *
     * BACKWARD COMPATIBILITY (for old saves):
     * - Old format only saved imported icons (collection='imported')
     * - If no default icons detected, merge imported icons with current defaults
     * - This ensures old diagrams still load correctly
     *
     * DETECTION:
     * - Check if loaded icons contain any default collection (isoflow, aws, gcp, etc.)
     * - If yes: New format, use all icons from server
     * - If no: Old format, merge imported with defaults
     */
    const loadedIcons = data.icons || [];
    console.log(`App: Server sent ${loadedIcons.length} icons`);

    // Auto-detect and load required icon packs
    await iconPackManager.loadPacksForDiagram(data.items || []);

    // Strategy: Check if server has ALL icons (both default and imported)
    // Server storage now saves ALL icons, so we should use them directly
    // For backward compatibility with old saves, we detect and merge

    let finalIcons;
    const hasDefaultIcons = loadedIcons.some((icon: any) => {
      return (
        icon.collection === 'isoflow' ||
        icon.collection === 'aws' ||
        icon.collection === 'gcp'
      );
    });

    if (hasDefaultIcons) {
      // New format: Server saved ALL icons (default + imported)
      // Use them directly to preserve any custom icon modifications
      console.log(
        `App: Using all ${loadedIcons.length} icons from server (includes defaults + imported)`
      );
      finalIcons = loadedIcons;
    } else {
      // Old format: Server only saved imported icons
      // Merge imported icons with currently loaded icon packs
      const importedIcons = loadedIcons.filter((icon: any) => {
        return icon.collection === 'imported';
      });
      finalIcons = [...iconPackManager.loadedIcons, ...importedIcons];
      console.log(
        `App: Old format detected. Merged ${importedIcons.length} imported icons with ${iconPackManager.loadedIcons.length} defaults = ${finalIcons.length} total`
      );
    }

    const mergedData: DiagramData = {
      ...data,
      title: data.title || data.name || 'Loaded Diagram',
      icons: finalIcons,
      colors: data.colors?.length ? data.colors : defaultColors,
      fitToScreen: data.fitToScreen !== false
    };

    const newDiagram = {
      id,
      name: data.name || 'Loaded Diagram',
      data: mergedData,
      createdAt: data.created || new Date().toISOString(),
      updatedAt: data.lastModified || new Date().toISOString()
    };

    console.log(`App: Setting all state for diagram ${id}`);

    // Use a single batch of state updates to minimize re-render issues
    // Update diagram data and increment key in the same render cycle
    setDiagramName(newDiagram.name);
    setCurrentDiagram(newDiagram);
    setCurrentModel(mergedData);
    setHasUnsavedChanges(false);

    // Update diagramData and key together
    // This ensures Isoflow gets the correct data with the new key
    setDiagramData(mergedData);
    setFossflowKey((prev) => {
      const newKey = prev + 1;
      console.log(`App: Updated fossflowKey from ${prev} to ${newKey}`);
      return newKey;
    });

    console.log(
      `App: Finished loading diagram ${id}, final icon count: ${finalIcons.length}`
    );
  };

  // i18n
  const { t, i18n } = useTranslation('app');
  
  // Get locale with fallback to en-US if not found
  const currentLocale = allLocales[i18n.language as keyof typeof allLocales] || allLocales['en-US'];

  // Auto-save functionality
  useEffect(() => {
    if (!currentModel || !hasUnsavedChanges || !currentDiagram) return;

    const autoSaveTimer = setTimeout(() => {
      // Include imported icons in auto-save
      const importedIcons = (
        currentModel?.icons ||
        diagramData.icons ||
        []
      ).filter((icon) => {
        return icon.collection === 'imported';
      });

      const savedData = {
        title: diagramName || currentDiagram.name,
        icons: importedIcons, // Save imported icons in auto-save
        colors: currentModel.colors || [],
        items: currentModel.items || [],
        views: currentModel.views || [],
        fitToScreen: true
      };

      const updatedDiagram: SavedDiagram = {
        ...currentDiagram,
        data: savedData,
        updatedAt: new Date().toISOString()
      };

      setDiagrams((prevDiagrams) => {
        return prevDiagrams.map((d) => {
          return d.id === currentDiagram.id ? updatedDiagram : d;
        });
      });

      // Update last opened data
      try {
        localStorage.setItem(
          'fossflow-last-opened-data',
          JSON.stringify(savedData)
        );
        setLastAutoSave(new Date());
        setHasUnsavedChanges(false);
      } catch (e) {
        if (e instanceof DOMException && e.name === 'QuotaExceededError') {
          showToast(t('alert.autoSaveFailed'), {
            variant: 'error',
            action: {
              label: t('nav.manageStorage'),
              onClick: () => {
                return setShowStorageManager(true);
              }
            }
          });
        } else {
          showToast(t('alert.autoSaveFailedGeneric'), { variant: 'warning' });
        }
      }
    }, 5000); // Auto-save after 5 seconds of changes

    return () => {
      return clearTimeout(autoSaveTimer);
    };
  }, [currentModel, hasUnsavedChanges, currentDiagram, diagramName]);

  // Warn before closing if there are unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = t('alert.beforeUnload');
        return e.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      return window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  // Keyboard shortcuts
  useEffect(() => {
    // Never hijack keys while the user is typing into a field or editing a
    // label on the canvas.
    const isEditingText = (target: EventTarget | null): boolean => {
      const el = target as HTMLElement | null;
      if (!el || !el.tagName) return false;
      const tag = el.tagName.toLowerCase();
      return (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        el.isContentEditable === true
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape closes whichever app-level dialog is open.
      if (e.key === 'Escape') {
        if (showSaveDialog || showLoadDialog || showExportDialog) {
          e.preventDefault();
          setShowSaveDialog(false);
          setShowLoadDialog(false);
          setShowExportDialog(false);
        }
        return;
      }

      if (e.repeat) return;
      if (!(e.ctrlKey || e.metaKey)) return;
      if (isEditingText(e.target)) return;

      const key = e.key.toLowerCase();

      // Ctrl+S or Cmd+S for Save
      if (key === 's') {
        e.preventDefault();

        // Quick save if current diagram exists and has unsaved changes
        if (currentDiagram && hasUnsavedChanges) {
          saveDiagram();
        } else {
          // Otherwise show save dialog
          setShowSaveDialog(true);
        }
        return;
      }

      // Ctrl+O or Cmd+O for Open/Load
      if (key === 'o') {
        e.preventDefault();
        setShowLoadDialog(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    currentDiagram,
    hasUnsavedChanges,
    showSaveDialog,
    showLoadDialog,
    showExportDialog
  ]);

  return (
    <div className="App">
      <div className="toolbar">
        {!isReadonlyUrl && (
          <>
            <button onClick={newDiagram}>{t('nav.newDiagram')}</button>
            {serverStorageAvailable && (
              <button
                onClick={() => {
                  return setShowDiagramManager(true);
                }}
                style={{ backgroundColor: '#2196F3', color: 'white' }}
              >
                🌐 {t('nav.serverStorage')}
              </button>
            )}
            <button
              onClick={() => {
                return setShowSaveDialog(true);
              }}
            >
              {t('nav.saveSessionOnly')}
            </button>
            <button
              onClick={() => {
                return setShowLoadDialog(true);
              }}
            >
              {t('nav.loadSessionOnly')}
            </button>
            <button
              onClick={() => {
                return setShowExportDialog(true);
              }}
              style={{ backgroundColor: '#007bff' }}
            >
              💾 {t('nav.exportFile')}
            </button>
            <button
              onClick={() => {
                if (currentDiagram && hasUnsavedChanges) {
                  saveDiagram();
                }
              }}
              disabled={!currentDiagram || !hasUnsavedChanges}
              style={{
                backgroundColor:
                  currentDiagram && hasUnsavedChanges ? '#ffc107' : '#6c757d',
                opacity: currentDiagram && hasUnsavedChanges ? 1 : 0.5,
                cursor:
                  currentDiagram && hasUnsavedChanges
                    ? 'pointer'
                    : 'not-allowed'
              }}
              title="Save to current session only"
            >
              {t('nav.quickSaveSession')}
            </button>
          </>
        )}
        {isReadonlyUrl && (
          <div
            style={{
              color: 'black',
              padding: '8px 16px',
              borderRadius: '4px',
              fontWeight: 'bold',
              border: '2px solid #000000'
            }}
          >
            {t('dialog.readOnly.mode')}
          </div>
        )}
        <ChangeLanguage />
        <span className="current-diagram">
          {isReadonlyUrl ? (
            <span>
              {t('status.current')}: {diagramName}
            </span>
          ) : (
            <>
              {currentDiagram
                ? `${t('status.current')}: ${currentDiagram.name}`
                : diagramName || t('status.untitled')}
              {hasUnsavedChanges && (
                <span style={{ color: '#ff9800', marginLeft: '10px' }}>
                  • {t('status.modified')}
                </span>
              )}
              <span
                style={{ fontSize: '12px', color: '#666', marginLeft: '10px' }}
              >
                ({t('status.sessionStorageNote')})
              </span>
            </>
          )}
        </span>
      </div>

      <div className="fossflow-container">
        <Isoflow
          key={`${fossflowKey}-${i18n.language}`}
          initialData={diagramData}
          onModelUpdated={handleModelUpdated}
          editorMode={isReadonlyUrl ? 'EXPLORABLE_READONLY' : 'EDITABLE'}
          locale={currentLocale}
          iconPackManager={{
            lazyLoadingEnabled: iconPackManager.lazyLoadingEnabled,
            onToggleLazyLoading: iconPackManager.toggleLazyLoading,
            packInfo: Object.values(iconPackManager.packInfo),
            enabledPacks: iconPackManager.enabledPacks,
            onTogglePack: (packName: string, enabled: boolean) => {
              iconPackManager.togglePack(packName as any, enabled);
            }
          }}
        />
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <Dialog
          title={t('dialog.save.title')}
          onClose={() => {
            return setShowSaveDialog(false);
          }}
          actions={
            <>
              <button onClick={saveDiagram}>{t('dialog.save.btnSave')}</button>
              <button
                onClick={() => {
                  return setShowSaveDialog(false);
                }}
              >
                {t('dialog.save.btnCancel')}
              </button>
            </>
          }
        >
          <div
            style={{
              backgroundColor: '#fff3cd',
              border: '1px solid #ffeeba',
              padding: '15px',
              borderRadius: '4px',
              marginBottom: '20px'
            }}
          >
            <strong>⚠️ {t('dialog.save.warningTitle')}:</strong>{' '}
            {t('dialog.save.warningMessage')}
            <br />
            {/*
              Rendered through <Trans> rather than dangerouslySetInnerHTML:
              translation catalogues are fetched at runtime, so they must
              never be treated as trusted markup. Only the tags listed here
              can appear in the output.
            */}
            <Trans
              i18nKey="dialog.save.warningExport"
              ns="app"
              components={{
                strong: <strong />,
                b: <strong />,
                br: <br />,
                i: <em />
              }}
            />
          </div>
          <input
            type="text"
            aria-label={t('dialog.save.placeholder')}
            placeholder={t('dialog.save.placeholder')}
            value={diagramName}
            onChange={(e) => {
              return setDiagramName(e.target.value);
            }}
            onKeyDown={(e) => {
              return e.key === 'Enter' && saveDiagram();
            }}
          />
        </Dialog>
      )}

      {/* Load Dialog */}
      {showLoadDialog && (
        <Dialog
          title={t('dialog.load.title')}
          onClose={() => {
            return setShowLoadDialog(false);
          }}
          actions={
            <button
              onClick={() => {
                return setShowLoadDialog(false);
              }}
            >
              {t('dialog.load.btnClose')}
            </button>
          }
        >
          <div
            style={{
              backgroundColor: '#fff3cd',
              border: '1px solid #ffeeba',
              padding: '15px',
              borderRadius: '4px',
              marginBottom: '20px'
            }}
          >
            <strong>⚠️ {t('dialog.load.noteTitle')}:</strong>{' '}
            {t('dialog.load.noteMessage')}
          </div>
          <div className="diagram-list">
            {diagrams.length === 0 ? (
              <p>{t('dialog.load.noSavedDiagrams')}</p>
            ) : (
              diagrams.map((diagram) => {
                return (
                  <div key={diagram.id} className="diagram-item">
                    <div>
                      <strong>{diagram.name}</strong>
                      <br />
                      <small>
                        {t('dialog.load.updated')}:{' '}
                        {new Date(diagram.updatedAt).toLocaleString()}
                      </small>
                    </div>
                    <div className="diagram-actions">
                      <button
                        onClick={() => {
                          return loadDiagram(diagram, false);
                        }}
                      >
                        {t('dialog.load.btnLoad')}
                      </button>
                      <button
                        onClick={() => {
                          return deleteDiagram(diagram.id);
                        }}
                      >
                        {t('dialog.load.btnDelete')}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Dialog>
      )}

      {/* Export Dialog */}
      {showExportDialog && (
        <Dialog
          title={t('dialog.export.title')}
          onClose={() => {
            return setShowExportDialog(false);
          }}
          actions={
            <>
              <button onClick={exportDiagram}>
                {t('dialog.export.btnDownload')}
              </button>
              <button
                onClick={() => {
                  return setShowExportDialog(false);
                }}
              >
                {t('dialog.export.btnCancel')}
              </button>
            </>
          }
        >
          <div
            style={{
              backgroundColor: '#d4edda',
              border: '1px solid #c3e6cb',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px'
            }}
          >
            <p style={{ margin: '0 0 10px 0' }}>
              <strong>✅ {t('dialog.export.recommendedTitle')}:</strong>{' '}
              {t('dialog.export.recommendedMessage')}
            </p>
            <p style={{ margin: 0, fontSize: '14px', color: '#155724' }}>
              {t('dialog.export.noteMessage')}
            </p>
          </div>
        </Dialog>
      )}

      {/* Storage Manager (code-split: loaded on first open) */}
      {showStorageManager && (
        <Suspense fallback={null}>
          <StorageManager
            onClose={() => {
              return setShowStorageManager(false);
            }}
          />
        </Suspense>
      )}

      {/* Diagram Manager (code-split: loaded on first open) */}
      {showDiagramManager && (
        <Suspense fallback={null}>
          <DiagramManager
            onLoadDiagram={handleDiagramManagerLoad}
            currentDiagramId={currentDiagram?.id}
            currentDiagramData={currentModel || diagramData}
            onClose={() => {
              return setShowDiagramManager(false);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
