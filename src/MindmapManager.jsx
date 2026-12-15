import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Plus,
  Trash2,
  Download,
  Upload,
  Save,
  FolderOpen,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Search,
  MessageSquare,
  Image as ImageIcon,
  CheckSquare,
  Square,
  Sparkles,
  Link2,
  GitMerge,
  FlaskConical,
  Scale,
  BookOpen,
  Layers,
  X,
  Check,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  ArrowUpRight,
  FileText,
  Eye,
  Filter,
  Zap,
} from 'lucide-react';

const THEMES = {
  thesis: {
    id: 'thesis',
    label: 'Thesis / Core',
    accent: '#6B4C7A',
    bg: '#F6F1F9',
    border: '#D5C3E0',
    badgeBg: '#EADFF2',
    badgeText: '#533861',
  },
  concept: {
    id: 'concept',
    label: 'Concept / Theory',
    accent: '#7E5A9B',
    bg: '#F8F3FA',
    border: '#DECBE8',
    badgeBg: '#EFE3F5',
    badgeText: '#62427D',
  },
  experiment: {
    id: 'experiment',
    label: 'Experiment',
    accent: '#4A6B53',
    bg: '#F1F6F2',
    border: '#C1D4C6',
    badgeBg: '#DFECE2',
    badgeText: '#37523E',
  },
  appraisal: {
    id: 'appraisal',
    label: 'Critical Appraisal',
    accent: '#B57C36',
    bg: '#FBF6EE',
    border: '#E5CFAF',
    badgeBg: '#F4E6D0',
    badgeText: '#8C5C22',
  },
  synthesis: {
    id: 'synthesis',
    label: 'Synthesis / Meld',
    accent: '#B85D78',
    bg: '#FCF2F5',
    border: '#E7C2CD',
    badgeBg: '#F6DFE6',
    badgeText: '#91425A',
  },
  horizon: {
    id: 'horizon',
    label: 'Long-Term Plan',
    accent: '#6D8259',
    bg: '#F4F7F0',
    border: '#CBD6BF',
    badgeBg: '#E4ECDC',
    badgeText: '#4F613E',
  },
};

const SCALES = [
  { id: 'none', label: 'No Scale Tag' },
  { id: 'micro', label: 'Micro / Molecular' },
  { id: 'meso', label: 'Meso / Circuit' },
  { id: 'macro', label: 'Macro / System' },
  { id: 'theoretical', label: 'Theoretical / Abstract' },
];

const LINK_RELATIONS = [
  { id: 'supports', label: 'supports', color: '#4A6B53' },
  { id: 'contradicts', label: 'contradicts', color: '#B85D78' },
  { id: 'informs', label: 'informs', color: '#7E5A9B' },
  { id: 'feeds into', label: 'feeds into', color: '#B57C36' },
];

const CHANNEL_NAME = 'luminamap_sync_channel_v1';
const STORAGE_KEY = 'luminamap_autosave_v2';

const createInitialMap = () => ({
  title: 'Doctoral Research Architecture',
  updatedAt: new Date().toISOString(),
  generalComments: [
    {
      id: 'gc-1',
      text: 'Use main themed nodes for structured hypotheses and experiments, and press M on any node to attach lightweight mini thought bubbles.',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ],
  crossLinks: [
    {
      id: 'cl-1',
      from: 'node-2',
      to: 'node-3',
      relation: 'informs',
    },
  ],
  nodes: {
    'node-root': {
      id: 'node-root',
      parentId: null,
      title: 'Core Thesis Question',
      theme: 'thesis',
      scale: 'theoretical',
      horizon: 'Year 1–3',
      reference: '',
      isMini: false,
      collapsed: false,
      x: 420,
      y: 280,
      themePoints: [
        { id: 'tp-1', text: 'Define primary mechanistic gap in literature', done: true },
        { id: 'tp-2', text: 'Establish multi-scale validation criteria', done: false },
      ],
      images: [],
      comments: [],
      experiment: { hypothesis: '', protocol: '', status: 'Planned' },
      appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
    },
    'node-2': {
      id: 'node-2',
      parentId: 'node-root',
      title: 'Conceptual Framework',
      theme: 'concept',
      scale: 'meso',
      horizon: 'Q1–Q2',
      reference: 'Smith et al., 2024',
      isMini: false,
      collapsed: false,
      x: 800,
      y: 140,
      themePoints: [
        { id: 'tp-3', text: 'Map competing theoretical models', done: false },
      ],
      images: [],
      comments: [],
      experiment: { hypothesis: '', protocol: '', status: 'Planned' },
      appraisal: { strengths: '', limitations: '', confidence: 'High' },
    },
    'node-3': {
      id: 'node-3',
      parentId: 'node-root',
      title: 'Pilot Assay Design',
      theme: 'experiment',
      scale: 'micro',
      horizon: 'Next 6 Weeks',
      reference: '',
      isMini: false,
      collapsed: false,
      x: 800,
      y: 410,
      themePoints: [],
      images: [],
      comments: [],
      experiment: {
        hypothesis: 'Perturbing pathway X alters downstream patterning window.',
        protocol: 'Time-course perturbation + quantitative imaging readout',
        status: 'In Progress',
      },
      appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
    },
    'node-mini-1': {
      id: 'node-mini-1',
      parentId: 'node-2',
      title: 'Check whether temporal gating explains the variance?',
      theme: 'concept',
      scale: 'none',
      horizon: '',
      reference: '',
      isMini: true,
      collapsed: false,
      x: 1120,
      y: 95,
      themePoints: [],
      images: [],
      comments: [],
      experiment: { hypothesis: '', protocol: '', status: 'Planned' },
      appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
    },
    'node-mini-2': {
      id: 'node-mini-2',
      parentId: 'node-2',
      title: 'Compare against alternative lineage model',
      theme: 'concept',
      scale: 'none',
      horizon: '',
      reference: '',
      isMini: true,
      collapsed: false,
      x: 1120,
      y: 185,
      themePoints: [],
      images: [],
      comments: [],
      experiment: { hypothesis: '', protocol: '', status: 'Planned' },
      appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
    },
  },
});

function compressImage(file, maxWidth = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function MindmapManager() {
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const isMenuBarMode = urlParams.get('mode') === 'menubar';

  const [mapData, setMapData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.nodes) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return createInitialMap();
  });

  const [selectedIds, setSelectedIds] = useState(['node-root']);
  const [editingNodeId, setEditingNodeId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [pan, setPan] = useState({ x: 40, y: 40 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });
  const dragNodeRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [themeFilter, setThemeFilter] = useState('all');
  const [linkingFromId, setLinkingFromId] = useState(null);
  const [activeRelation, setActiveRelation] = useState('supports');
  const [inspectorTab, setInspectorTab] = useState('node');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [brainstormOpen, setBrainstormOpen] = useState(false);
  const [brainstormText, setBrainstormText] = useState('');
  const [brainstormAsMini, setBrainstormAsMini] = useState(true);

  const [fileHandle, setFileHandle] = useState(null);
  const [fileName, setFileName] = useState('doctoral-map.mindmap');
  const [statusToast, setStatusToast] = useState('');

  // Menu bar quick capture state
  const [quickTitle, setQuickTitle] = useState(urlParams.get('title') || '');
  const [quickParentId, setQuickParentId] = useState('node-root');
  const [quickTheme, setQuickTheme] = useState(urlParams.get('theme') || 'concept');
  const [quickIsMini, setQuickIsMini] = useState(true);
  const [quickNote, setQuickNote] = useState('');

  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const channelRef = useRef(null);

  const showToast = useCallback((msg) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 2600);
  }, []);

  // Persist to localStorage and broadcast to other open windows
  const commitMapUpdate = useCallback((updater, broadcast = true) => {
    setMapData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      const stamped = { ...next, updatedAt: new Date().toISOString() };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
      } catch {
        // ignore quota errors
      }
      if (broadcast && channelRef.current) {
        channelRef.current.postMessage({ type: 'SYNC_MAP', payload: stamped });
      }
      return stamped;
    });
  }, []);

  // BroadcastChannel + storage cross-window listener
  useEffect(() => {
    if (typeof BroadcastChannel !== 'undefined') {
      const bc = new BroadcastChannel(CHANNEL_NAME);
      channelRef.current = bc;
      bc.onmessage = (event) => {
        if (event.data?.type === 'SYNC_MAP' && event.data.payload) {
          setMapData(event.data.payload);
          showToast('Synced new node from Menu Bar');
        }
      };
      return () => bc.close();
    }
  }, [showToast]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setMapData(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const primarySelectedId = selectedIds[0] || null;
  const selectedNode = primarySelectedId ? mapData.nodes[primarySelectedId] : null;

  // Determine hidden nodes due to collapsed ancestors
  const hiddenNodeIds = useMemo(() => {
    const hidden = new Set();
    const nodes = mapData.nodes;
    Object.values(nodes).forEach((node) => {
      let curr = node.parentId ? nodes[node.parentId] : null;
      while (curr) {
        if (curr.collapsed) {
          hidden.add(node.id);
          break;
        }
        curr = curr.parentId ? nodes[curr.parentId] : null;
      }
    });
    return hidden;
  }, [mapData.nodes]);

  const visibleNodes = useMemo(
    () => Object.values(mapData.nodes).filter((n) => !hiddenNodeIds.has(n.id)),
    [mapData.nodes, hiddenNodeIds]
  );

  // Add either a full themed child node or a mini thought node
  const addChildNode = useCallback(
    (parentId, options = {}) => {
      const parent = mapData.nodes[parentId] || Object.values(mapData.nodes)[0];
      if (!parent) return null;

      const isMini = Boolean(options.isMini);
      const siblings = Object.values(mapData.nodes).filter((n) => n.parentId === parent.id);
      const offsetY = (siblings.length - 1) * (isMini ? 68 : 135) + (siblings.length === 0 ? 0 : 45);
      const offsetX = isMini ? 290 : 340;

      const newId = `node-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const newNode = {
        id: newId,
        parentId: parent.id,
        title: options.title || (isMini ? 'Quick thought...' : 'New Concept'),
        theme: options.theme || parent.theme || 'concept',
        scale: isMini ? 'none' : parent.scale || 'none',
        horizon: '',
        reference: '',
        isMini,
        collapsed: false,
        x: parent.x + offsetX,
        y: parent.y + offsetY,
        themePoints: [],
        images: [],
        comments: options.comment
          ? [
              {
                id: `c-${Date.now()}`,
                text: options.comment,
                createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]
          : [],
        experiment: { hypothesis: '', protocol: '', status: 'Planned' },
        appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
      };

      commitMapUpdate((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [parent.id]: { ...prev.nodes[parent.id], collapsed: false },
          [newId]: newNode,
        },
      }));

      setSelectedIds([newId]);
      if (options.autoEdit !== false) {
        setEditingNodeId(newId);
        setEditingTitle(options.title || '');
      }
      return newId;
    },
    [mapData.nodes, commitMapUpdate]
  );

  const addSiblingNode = useCallback(
    (nodeId) => {
      const node = mapData.nodes[nodeId];
      if (!node) return;
      const targetParent = node.parentId || node.id;
      addChildNode(targetParent, { isMini: node.isMini, theme: node.theme });
    },
    [mapData.nodes, addChildNode]
  );

  const promoteMiniNode = useCallback(
    (nodeId) => {
      commitMapUpdate((prev) => {
        const target = prev.nodes[nodeId];
        if (!target) return prev;
        return {
          ...prev,
          nodes: {
            ...prev.nodes,
            [nodeId]: {
              ...target,
              isMini: false,
              scale: target.scale === 'none' ? 'meso' : target.scale,
            },
          },
        };
      });
      showToast('Promoted thought to full themed node');
    },
    [commitMapUpdate, showToast]
  );

  const deleteNode = useCallback(
    (nodeId) => {
      const node = mapData.nodes[nodeId];
      if (!node || !node.parentId) {
        showToast('Root thesis node cannot be deleted');
        return;
      }

      const toDelete = new Set([nodeId]);
      let added = true;
      while (added) {
        added = false;
        Object.values(mapData.nodes).forEach((n) => {
          if (n.parentId && toDelete.has(n.parentId) && !toDelete.has(n.id)) {
            toDelete.add(n.id);
            added = true;
          }
        });
      }

      commitMapUpdate((prev) => {
        const nextNodes = { ...prev.nodes };
        toDelete.forEach((id) => delete nextNodes[id]);
        const nextLinks = prev.crossLinks.filter(
          (l) => !toDelete.has(l.from) && !toDelete.has(l.to)
        );
        return { ...prev, nodes: nextNodes, crossLinks: nextLinks };
      });

      setSelectedIds([node.parentId]);
      showToast('Removed branch');
    },
    [mapData.nodes, commitMapUpdate, showToast]
  );

  const meldSelectedNodes = useCallback(() => {
    if (selectedIds.length < 2) return;
    const sources = selectedIds.map((id) => mapData.nodes[id]).filter(Boolean);
    if (sources.length < 2) return;

    const avgX = sources.reduce((sum, n) => sum + n.x, 0) / sources.length + 320;
    const avgY = sources.reduce((sum, n) => sum + n.y, 0) / sources.length;
    const newId = `node-meld-${Date.now()}`;

    const meldNode = {
      id: newId,
      parentId: sources[0].id,
      title: `Synthesis: ${sources.map((s) => s.title.slice(0, 18)).join(' + ')}`,
      theme: 'synthesis',
      scale: 'theoretical',
      horizon: '',
      reference: '',
      isMini: false,
      collapsed: false,
      x: avgX,
      y: avgY,
      themePoints: sources.map((s, idx) => ({
        id: `tp-m-${idx}-${Date.now()}`,
        text: `Integrate: ${s.title}`,
        done: false,
      })),
      images: [],
      comments: [],
      experiment: { hypothesis: '', protocol: '', status: 'Planned' },
      appraisal: { strengths: '', limitations: '', confidence: 'Medium' },
    };

    const newLinks = sources.slice(1).map((s, idx) => ({
      id: `cl-meld-${idx}-${Date.now()}`,
      from: s.id,
      to: newId,
      relation: 'feeds into',
    }));

    commitMapUpdate((prev) => ({
      ...prev,
      nodes: { ...prev.nodes, [newId]: meldNode },
      crossLinks: [...prev.crossLinks, ...newLinks],
    }));

    setSelectedIds([newId]);
    setEditingNodeId(newId);
    setEditingTitle(meldNode.title);
    showToast(`Melded ${sources.length} ideas into a Synthesis node`);
  }, [selectedIds, mapData.nodes, commitMapUpdate, showToast]);

  const updateNodeField = useCallback(
    (nodeId, patch) => {
      commitMapUpdate((prev) => {
        const existing = prev.nodes[nodeId];
        if (!existing) return prev;
        return {
          ...prev,
          nodes: {
            ...prev.nodes,
            [nodeId]: { ...existing, ...patch },
          },
        };
      });
    },
    [commitMapUpdate]
  );

  // Save to disk via File System Access API or fallback download
  const saveToFile = useCallback(
    async (forceSaveAs = false) => {
      const jsonStr = JSON.stringify(mapData, null, 2);
      try {
        if ('showSaveFilePicker' in window) {
          let handle = forceSaveAs ? null : fileHandle;
          if (!handle) {
            handle = await window.showSaveFilePicker({
              suggestedName: fileName,
              types: [
                {
                  description: 'LuminaMap Research File',
                  accept: { 'application/json': ['.mindmap', '.json'] },
                },
              ],
            });
            setFileHandle(handle);
            setFileName(handle.name);
          }
          const writable = await handle.createWritable();
          await writable.write(jsonStr);
          await writable.close();
          showToast(`Saved to ${handle.name}`);
          return;
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }

      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName.endsWith('.mindmap') ? fileName : `${fileName}.mindmap`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded .mindmap file');
    },
    [mapData, fileHandle, fileName, showToast]
  );

  const openFromFile = useCallback(async () => {
    try {
      if ('showOpenFilePicker' in window) {
        const [handle] = await window.showOpenFilePicker({
          types: [
            {
              description: 'LuminaMap Research File',
              accept: { 'application/json': ['.mindmap', '.json'] },
            },
          ],
        });
        const file = await handle.getFile();
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (parsed && parsed.nodes) {
          commitMapUpdate(parsed);
          setFileHandle(handle);
          setFileName(handle.name);
          setSelectedIds([Object.keys(parsed.nodes)[0]]);
          showToast(`Opened ${handle.name}`);
        }
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
    fileInputRef.current?.click();
  }, [commitMapUpdate, showToast]);

  const handleFallbackFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed && parsed.nodes) {
          commitMapUpdate(parsed);
          setFileName(file.name);
          setSelectedIds([Object.keys(parsed.nodes)[0]]);
          showToast(`Loaded ${file.name}`);
        }
      } catch {
        showToast('Invalid .mindmap file');
      }
    };
    reader.readAsText(file);
  };

  // Global keyboard shortcuts
  useEffect(() => {
    if (isMenuBarMode) return;
    const onKeyDown = (e) => {
      const tag = e.target.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveToFile(e.shiftKey);
        return;
      }

      if (isTyping || editingNodeId) return;

      if (e.key === 'Tab' && primarySelectedId) {
        e.preventDefault();
        addChildNode(primarySelectedId, { isMini: false });
      } else if (e.key.toLowerCase() === 'm' && primarySelectedId) {
        e.preventDefault();
        addChildNode(primarySelectedId, { isMini: true });
      } else if (e.key === 'Enter' && primarySelectedId) {
        e.preventDefault();
        addSiblingNode(primarySelectedId);
      } else if (e.key.toLowerCase() === 'l' && primarySelectedId) {
        e.preventDefault();
        setLinkingFromId((prev) => (prev ? null : primarySelectedId));
      } else if (e.key.toLowerCase() === 'b' && primarySelectedId) {
        e.preventDefault();
        setBrainstormOpen(true);
      } else if ((e.key === 'Backspace' || e.key === 'Delete') && primarySelectedId) {
        e.preventDefault();
        deleteNode(primarySelectedId);
      } else if (e.key === 'Escape') {
        setLinkingFromId(null);
        setBrainstormOpen(false);
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isMenuBarMode,
    editingNodeId,
    primarySelectedId,
    addChildNode,
    addSiblingNode,
    deleteNode,
    saveToFile,
  ]);

  // Canvas Pan & Node Drag handlers
  const handleCanvasMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.dataset.canvasBg === 'true') {
      setIsPanning(true);
      panStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
      setLinkingFromId(null);
    }
  };

  const handleMouseMove = (e) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStartRef.current.x, y: e.clientY - panStartRef.current.y });
      return;
    }
    if (dragNodeRef.current) {
      const { id, startMouseX, startMouseY, startNodeX, startNodeY } = dragNodeRef.current;
      const dx = (e.clientX - startMouseX) / zoom;
      const dy = (e.clientY - startMouseY) / zoom;
      setMapData((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [id]: { ...prev.nodes[id], x: startNodeX + dx, y: startNodeY + dy },
        },
      }));
    }
  };

  const handleMouseUp = () => {
    if (isPanning) setIsPanning(false);
    if (dragNodeRef.current) {
      dragNodeRef.current = null;
      commitMapUpdate((prev) => prev);
    }
  };

  const handleNodeMouseDown = (e, node) => {
    e.stopPropagation();

    if (linkingFromId && linkingFromId !== node.id) {
      const newLink = {
        id: `cl-${Date.now()}`,
        from: linkingFromId,
        to: node.id,
        relation: activeRelation,
      };
      commitMapUpdate((prev) => ({
        ...prev,
        crossLinks: [...prev.crossLinks, newLink],
      }));
      setLinkingFromId(null);
      showToast(`Linked idea (${activeRelation})`);
      return;
    }

    if (e.shiftKey) {
      setSelectedIds((prev) =>
        prev.includes(node.id) ? prev.filter((id) => id !== node.id) : [...prev, node.id]
      );
    } else {
      setSelectedIds([node.id]);
    }

    if (editingNodeId !== node.id) {
      dragNodeRef.current = {
        id: node.id,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startNodeX: node.x,
        startNodeY: node.y,
      };
    }
  };

  const commitTitleEdit = (nodeId, spawnAnotherMini = false) => {
    const trimmed = editingTitle.trim();
    const node = mapData.nodes[nodeId];
    if (node) {
      updateNodeField(nodeId, {
        title: trimmed || (node.isMini ? 'Untitled thought' : 'Untitled Node'),
      });
    }
    setEditingNodeId(null);
    if (spawnAnotherMini && node && node.isMini && node.parentId) {
      addChildNode(node.parentId, { isMini: true });
    }
  };

  const handleBrainstormSubmit = (e) => {
    e.preventDefault();
    if (!primarySelectedId || !brainstormText.trim()) return;
    const lines = brainstormText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    lines.forEach((line, index) => {
      setTimeout(() => {
        addChildNode(primarySelectedId, {
          title: line,
          isMini: brainstormAsMini,
          autoEdit: false,
        });
      }, index * 15);
    });
    setBrainstormText('');
    setBrainstormOpen(false);
    showToast(`Added ${lines.length} ${brainstormAsMini ? 'mini thoughts' : 'nodes'}`);
  };

  // Compact macOS Menu Bar Quick-Capture Mode (?mode=menubar)
  if (isMenuBarMode) {
    const mainNodes = Object.values(mapData.nodes).filter((n) => !n.isMini);
    const handleQuickSubmit = (e) => {
      e.preventDefault();
      if (!quickTitle.trim()) return;
      const targetParent = mapData.nodes[quickParentId] ? quickParentId : mainNodes[0]?.id;
      addChildNode(targetParent, {
        title: quickTitle.trim(),
        theme: quickTheme,
        isMini: quickIsMini,
        comment: quickNote.trim(),
        autoEdit: false,
      });
      setQuickTitle('');
      setQuickNote('');
      showToast('Added to mindmap!');
    };

    return (
      <div
        className="min-h-screen p-5 flex flex-col justify-between"
        style={{
          backgroundColor: '#F8F4EC',
          color: '#2E262B',
          fontFamily: '"New York", "Iowan Old Style", Palatino, Georgia, serif',
        }}
      >
        <div>
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2D8C8]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6B4C7A]" />
              <h1 className="text-base font-semibold tracking-tight">LuminaMap Quick Capture</h1>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#EFE9DF] text-[#6B5E62]">
              Menu Bar Sync
            </span>
          </div>

          <form onSubmit={handleQuickSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-[#6B5E62] mb-1">
                Thought, Hypothesis, or Idea
              </label>
              <input
                type="text"
                autoFocus
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="e.g., Check dorsal closure timing in mutant..."
                className="w-full px-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#6B4C7A]"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuickIsMini(true)}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs border transition ${
                  quickIsMini
                    ? 'bg-[#EADFF2] border-[#6B4C7A] text-[#533861] font-medium'
                    : 'bg-[#FDFBF7] border-[#D8CBB8] text-[#6B5E62]'
                }`}
              >
                Mini Thought Bubble
              </button>
              <button
                type="button"
                onClick={() => setQuickIsMini(false)}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs border transition ${
                  !quickIsMini
                    ? 'bg-[#EADFF2] border-[#6B4C7A] text-[#533861] font-medium'
                    : 'bg-[#FDFBF7] border-[#D8CBB8] text-[#6B5E62]'
                }`}
              >
                Full Themed Node
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-[#6B5E62] mb-1">
                  Attach to Branch
                </label>
                <select
                  value={quickParentId}
                  onChange={(e) => setQuickParentId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#FDFBF7] border border-[#D8CBB8] text-xs"
                >
                  {mainNodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B5E62] mb-1">Theme</label>
                <select
                  value={quickTheme}
                  onChange={(e) => setQuickTheme(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#FDFBF7] border border-[#D8CBB8] text-xs"
                >
                  {Object.values(THEMES).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B5E62] mb-1">
                Optional Note
              </label>
              <textarea
                rows={2}
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
                placeholder="Context, reference, or follow-up question..."
                className="w-full px-3 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#D8CBB8] text-xs focus:outline-none focus:border-[#6B4C7A]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-xl text-sm font-medium text-white shadow-sm transition hover:opacity-95"
              style={{ backgroundColor: '#6B4C7A' }}
            >
              Add to Mindmap
            </button>
          </form>
        </div>

        {statusToast && (
          <div className="mt-3 text-center text-xs py-1.5 px-3 rounded-lg bg-[#DFECE2] text-[#37523E]">
            {statusToast}
          </div>
        )}
      </div>
    );
  }

  // Search & filter match check
  const matchesFilter = (node) => {
    if (themeFilter !== 'all' && node.theme !== themeFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      node.title.toLowerCase().includes(q) ||
      (node.reference || '').toLowerCase().includes(q) ||
      node.themePoints.some((tp) => tp.text.toLowerCase().includes(q)) ||
      node.comments.some((c) => c.text.toLowerCase().includes(q))
    );
  };

  return (
    <div
      className="h-screen w-screen overflow-hidden flex flex-col select-none"
      style={{
        backgroundColor: '#F8F4EC',
        color: '#2E262B',
        fontFamily: '"New York", "Iowan Old Style", Palatino, Georgia, serif',
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".mindmap,.json"
        className="hidden"
        onChange={handleFallbackFileUpload}
      />

      {/* Minimalist Warm Toolbar */}
      <header className="h-13 px-4 border-b border-[#E3D9C8] bg-[#FDFBF7]/90 backdrop-blur-md flex items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#6B4C7A]" />
            <input
              value={mapData.title}
              onChange={(e) => commitMapUpdate((prev) => ({ ...prev, title: e.target.value }))}
              className="font-semibold text-base bg-transparent border-b border-transparent hover:border-[#D5C7B2] focus:border-[#6B4C7A] focus:outline-none px-1"
            />
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#EFE9DF] text-[#75676C]">
            {fileName}
          </span>
        </div>

        {/* Action Cluster */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => primarySelectedId && addChildNode(primarySelectedId, { isMini: false })}
            disabled={!primarySelectedId}
            title="Add Themed Node (Tab)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#EADFF2] text-[#533861] hover:bg-[#DFCEF0] disabled:opacity-40 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Themed Node
          </button>

          <button
            onClick={() => primarySelectedId && addChildNode(primarySelectedId, { isMini: true })}
            disabled={!primarySelectedId}
            title="Add Mini Thought Node (M)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F4E6D0] text-[#8C5C22] hover:bg-[#EDD8B7] disabled:opacity-40 transition"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Mini Thought
          </button>

          <button
            onClick={() => primarySelectedId && setBrainstormOpen(true)}
            disabled={!primarySelectedId}
            title="Rapid Brainstorm Burst (B)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#EFE9DF] text-[#4E4347] hover:bg-[#E5DDD0] disabled:opacity-40 transition"
          >
            <Zap className="w-3.5 h-3.5 text-[#B57C36]" />
            Burst
          </button>

          <div className="h-4 w-px bg-[#DFD4C3] mx-1" />

          <button
            onClick={() => setLinkingFromId((prev) => (prev ? null : primarySelectedId))}
            disabled={!primarySelectedId}
            title="Cross-Link Ideas (L)"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
              linkingFromId
                ? 'bg-[#6B4C7A] text-white'
                : 'bg-[#EFE9DF] text-[#4E4347] hover:bg-[#E5DDD0]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            {linkingFromId ? 'Click Target...' : 'Link'}
          </button>

          {selectedIds.length >= 2 && (
            <button
              onClick={meldSelectedNodes}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#F6DFE6] text-[#91425A] border border-[#E7C2CD] hover:bg-[#F0CED9] transition"
            >
              <GitMerge className="w-3.5 h-3.5" />
              Meld ({selectedIds.length})
            </button>
          )}

          <div className="h-4 w-px bg-[#DFD4C3] mx-1" />

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8A7B80] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter thoughts..."
              className="pl-7 pr-2.5 py-1 rounded-lg text-xs bg-[#F3EDE2] border border-[#DFD4C3] focus:outline-none focus:border-[#6B4C7A] w-36"
            />
          </div>

          <button
            onClick={openFromFile}
            title="Open .mindmap file"
            className="p-1.5 rounded-lg hover:bg-[#EFE9DF] text-[#5C4E53]"
          >
            <FolderOpen className="w-4 h-4" />
          </button>
          <button
            onClick={() => saveToFile(false)}
            title="Save .mindmap file (⌘S)"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#4A6B53] text-white hover:opacity-95"
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Infinite Dot-Grid Canvas */}
        <main
          data-canvas-bg="true"
          onMouseDown={handleCanvasMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing"
          style={{
            backgroundImage: 'radial-gradient(#D4C8B6 1px, transparent 1px)',
            backgroundSize: `${22 * zoom}px ${22 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          {/* Floating Theme Filter Bar */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-[#FDFBF7]/90 backdrop-blur px-2.5 py-1.5 rounded-xl border border-[#E3D9C8] shadow-xs">
            <Filter className="w-3.5 h-3.5 text-[#8A7B80] mr-1" />
            <button
              onClick={() => setThemeFilter('all')}
              className={`px-2 py-0.5 rounded-md text-xs transition ${
                themeFilter === 'all'
                  ? 'bg-[#6B4C7A] text-white'
                  : 'text-[#6B5E62] hover:bg-[#EFE9DF]'
              }`}
            >
              All
            </button>
            {Object.values(THEMES).map((t) => (
              <button
                key={t.id}
                onClick={() => setThemeFilter(t.id)}
                className={`px-2 py-0.5 rounded-md text-xs transition flex items-center gap-1 ${
                  themeFilter === t.id ? 'font-semibold ring-1' : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: t.badgeBg,
                  color: t.badgeText,
                  borderColor: t.accent,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t.accent }} />
                {t.label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Link Relation Picker Banner */}
          {linkingFromId && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#FDFBF7] border border-[#6B4C7A] px-3 py-1.5 rounded-full shadow-md text-xs">
              <span className="font-medium text-[#6B4C7A]">Linking as:</span>
              {LINK_RELATIONS.map((rel) => (
                <button
                  key={rel.id}
                  onClick={() => setActiveRelation(rel.id)}
                  className={`px-2 py-0.5 rounded-full text-xs ${
                    activeRelation === rel.id ? 'text-white font-medium' : 'bg-[#EFE9DF]'
                  }`}
                  style={activeRelation === rel.id ? { backgroundColor: rel.color } : {}}
                >
                  {rel.label}
                </button>
              ))}
              <button onClick={() => setLinkingFromId(null)} className="ml-1 text-[#8A7B80]">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Transformed Canvas Layer */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '0 0',
            }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* SVG Edges Layer */}
            <svg className="overflow-visible absolute top-0 left-0 w-1 h-1 pointer-events-none">
              {/* Parent -> Child Structural Branches */}
              {visibleNodes.map((node) => {
                if (!node.parentId) return null;
                const parent = mapData.nodes[node.parentId];
                if (!parent || hiddenNodeIds.has(parent.id)) return null;

                const startX = parent.x + (parent.isMini ? 190 : 250);
                const startY = parent.y + (parent.isMini ? 22 : 48);
                const endX = node.x;
                const endY = node.y + (node.isMini ? 22 : 48);
                const midX = (startX + endX) / 2;
                const theme = THEMES[node.theme] || THEMES.concept;

                return (
                  <path
                    key={`edge-${node.id}`}
                    d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                    fill="none"
                    stroke={node.isMini ? '#B57C36' : theme.accent}
                    strokeWidth={node.isMini ? 1.5 : 2.2}
                    strokeDasharray={node.isMini ? '4 4' : undefined}
                    strokeOpacity={node.isMini ? 0.65 : 0.55}
                  />
                );
              })}

              {/* Cross-Links Between Trains of Thought */}
              {mapData.crossLinks.map((link) => {
                const from = mapData.nodes[link.from];
                const to = mapData.nodes[link.to];
                if (!from || !to || hiddenNodeIds.has(from.id) || hiddenNodeIds.has(to.id)) {
                  return null;
                }
                const relObj =
                  LINK_RELATIONS.find((r) => r.id === link.relation) || LINK_RELATIONS[0];
                const x1 = from.x + (from.isMini ? 95 : 125);
                const y1 = from.y + (from.isMini ? 22 : 48);
                const x2 = to.x + (to.isMini ? 95 : 125);
                const y2 = to.y + (to.isMini ? 22 : 48);
                const cx = (x1 + x2) / 2;
                const cy = Math.min(y1, y2) - 55;

                return (
                  <g key={link.id}>
                    <path
                      d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                      fill="none"
                      stroke={relObj.color}
                      strokeWidth="1.75"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={cx}
                      y={cy + 14}
                      textAnchor="middle"
                      fill={relObj.color}
                      fontSize="11"
                      fontStyle="italic"
                    >
                      {link.relation}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Nodes Layer */}
            {visibleNodes.map((node) => {
              const theme = THEMES[node.theme] || THEMES.concept;
              const isSelected = selectedIds.includes(node.id);
              const isDimmed = !matchesFilter(node);
              const childrenCount = Object.values(mapData.nodes).filter(
                (n) => n.parentId === node.id
              ).length;

              // MINI THOUGHT / IDEA NODE RENDERING
              if (node.isMini) {
                return (
                  <div
                    key={node.id}
                    onMouseDown={(e) => handleNodeMouseDown(e, node)}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      setEditingNodeId(node.id);
                      setEditingTitle(node.title);
                    }}
                    style={{
                      transform: `translate(${node.x}px, ${node.y}px)`,
                      backgroundColor: '#FDFBF7',
                      borderColor: isSelected ? '#B57C36' : '#D9C8AE',
                    }}
                    className={`group pointer-events-auto absolute w-52 px-3 py-2 rounded-2xl border border-dashed shadow-xs transition-shadow cursor-pointer ${
                      isSelected ? 'ring-2 ring-[#B57C36]/40 shadow-md' : 'hover:shadow'
                    } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
                  >
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-3.5 h-3.5 text-[#B57C36] shrink-0 mt-0.5" />
                      {editingNodeId === node.id ? (
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => commitTitleEdit(node.id, false)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              commitTitleEdit(node.id, e.metaKey || e.ctrlKey);
                            } else if (e.key === 'Escape') {
                              setEditingNodeId(null);
                            }
                          }}
                          className="w-full text-xs bg-transparent focus:outline-none text-[#2E262B]"
                        />
                      ) : (
                        <p className="text-xs leading-snug text-[#3D3337] break-words flex-1">
                          {node.title}
                        </p>
                      )}
                    </div>

                    {/* Hover Mini Actions */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1 mt-1.5 pt-1 border-t border-[#EFE7D8]">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addChildNode(node.parentId || node.id, { isMini: true });
                        }}
                        title="Add another mini thought"
                        className="text-[10px] px-1.5 py-0.5 rounded bg-[#F4E6D0] text-[#8C5C22] hover:bg-[#EAD4B2]"
                      >
                        + Thought
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          promoteMiniNode(node.id);
                        }}
                        title="Promote to Full Themed Node"
                        className="text-[10px] px-1.5 py-0.5 rounded bg-[#EADFF2] text-[#533861] hover:bg-[#DEC9EE] flex items-center gap-0.5"
                      >
                        <ArrowUpRight className="w-2.5 h-2.5" />
                        Promote
                      </button>
                    </div>
                  </div>
                );
              }

              // FULL THEMED RESEARCH NODE RENDERING
              return (
                <div
                  key={node.id}
                  onMouseDown={(e) => handleNodeMouseDown(e, node)}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setEditingNodeId(node.id);
                    setEditingTitle(node.title);
                  }}
                  style={{
                    transform: `translate(${node.x}px, ${node.y}px)`,
                    backgroundColor: theme.bg,
                    borderColor: isSelected ? theme.accent : theme.border,
                  }}
                  className={`group pointer-events-auto absolute w-64 rounded-2xl border-2 p-3.5 shadow-sm transition-shadow cursor-pointer ${
                    isSelected ? 'ring-3 ring-[#6B4C7A]/25 shadow-md' : 'hover:shadow-md'
                  } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
                >
                  {/* Card Header Badges */}
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span
                      style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                      className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    >
                      {theme.label}
                    </span>

                    <div className="flex items-center gap-1">
                      {node.scale && node.scale !== 'none' && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FDFBF7]/80 text-[#6B5E62] border border-[#E3D9C8]">
                          {node.scale}
                        </span>
                      )}
                      {childrenCount > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateNodeField(node.id, { collapsed: !node.collapsed });
                          }}
                          className="p-0.5 rounded hover:bg-black/5 text-[#6B5E62]"
                        >
                          {node.collapsed ? (
                            <ChevronRight className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Node Title */}
                  {editingNodeId === node.id ? (
                    <input
                      autoFocus
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onBlur={() => commitTitleEdit(node.id, false)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitTitleEdit(node.id, false);
                        if (e.key === 'Escape') setEditingNodeId(null);
                      }}
                      className="w-full font-semibold text-sm bg-white/80 px-1.5 py-0.5 rounded border border-[#6B4C7A] focus:outline-none"
                    />
                  ) : (
                    <h3 className="font-semibold text-sm leading-snug text-[#2E262B]">
                      {node.title}
                    </h3>
                  )}

                  {/* Literature Reference Pill */}
                  {node.reference && (
                    <div className="mt-1.5 flex items-center gap-1 text-[11px] italic text-[#6B5E62]">
                      <BookOpen className="w-3 h-3 shrink-0" />
                      <span className="truncate">{node.reference}</span>
                    </div>
                  )}

                  {/* Theme Points Preview */}
                  {node.themePoints.length > 0 && (
                    <ul className="mt-2 space-y-1 border-t border-black/5 pt-2">
                      {node.themePoints.map((tp) => (
                        <li
                          key={tp.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            updateNodeField(node.id, {
                              themePoints: node.themePoints.map((item) =>
                                item.id === tp.id ? { ...item, done: !item.done } : item
                              ),
                            });
                          }}
                          className="flex items-start gap-1.5 text-xs text-[#4A3F43] hover:text-black"
                        >
                          {tp.done ? (
                            <CheckSquare className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#4A6B53]" />
                          ) : (
                            <Square className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8A7B80]" />
                          )}
                          <span className={tp.done ? 'line-through opacity-60' : ''}>{tp.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Embedded Images Preview */}
                  {node.images.length > 0 && (
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {node.images.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt="Node visual"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxImage(img);
                          }}
                          className="w-full h-16 object-cover rounded-lg border border-black/10 hover:opacity-90"
                        />
                      ))}
                    </div>
                  )}

                  {/* Quick Hover Footer: + Thought & + Node */}
                  <div className="mt-2.5 pt-2 border-t border-black/5 flex items-center justify-between text-[11px] text-[#75676C]">
                    <div className="flex items-center gap-2">
                      {node.comments.length > 0 && (
                        <span className="flex items-center gap-0.5">
                          <MessageSquare className="w-3 h-3" />
                          {node.comments.length}
                        </span>
                      )}
                      {node.horizon && <span>{node.horizon}</span>}
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addChildNode(node.id, { isMini: true });
                        }}
                        title="Attach a Mini Thought Bubble (M)"
                        className="px-1.5 py-0.5 rounded bg-[#F4E6D0] text-[#8C5C22] font-medium hover:bg-[#EAD4B2] flex items-center gap-0.5"
                      >
                        <Lightbulb className="w-3 h-3" />+ Thought
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addChildNode(node.id, { isMini: false });
                        }}
                        title="Add Themed Sub-Node (Tab)"
                        className="px-1.5 py-0.5 rounded bg-white/80 text-[#3D3337] hover:bg-white"
                      >
                        + Node
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom-Left Zoom & Shortcuts Pill */}
          <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 bg-[#FDFBF7]/90 backdrop-blur px-3 py-1.5 rounded-full border border-[#E3D9C8] shadow-xs text-xs text-[#6B5E62]">
            <button onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.1).toFixed(2)))}>
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.1).toFixed(2)))}>
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setPan({ x: 40, y: 40 });
                setZoom(1);
              }}
              title="Reset view"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <span className="text-[#C7B9A5]">|</span>
            <span>
              <b>M</b> Mini Thought · <b>Tab</b> Node · <b>L</b> Link · <b>Shift+Click</b> Meld
            </span>
          </div>
        </main>

        {/* Right Inspector Drawer */}
        <aside className="w-88 border-l border-[#E3D9C8] bg-[#FDFBF7] flex flex-col overflow-hidden z-10">
          <div className="flex border-b border-[#E3D9C8] text-xs font-medium">
            <button
              onClick={() => setInspectorTab('node')}
              className={`flex-1 py-2.5 text-center border-b-2 transition ${
                inspectorTab === 'node'
                  ? 'border-[#6B4C7A] text-[#6B4C7A]'
                  : 'border-transparent text-[#75676C]'
              }`}
            >
              Selected {selectedNode?.isMini ? 'Thought' : 'Node'}
            </button>
            <button
              onClick={() => setInspectorTab('general')}
              className={`flex-1 py-2.5 text-center border-b-2 transition ${
                inspectorTab === 'general'
                  ? 'border-[#6B4C7A] text-[#6B4C7A]'
                  : 'border-transparent text-[#75676C]'
              }`}
            >
              General Notes ({mapData.generalComments.length})
            </button>
          </div>

          {inspectorTab === 'node' && selectedNode ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {/* Mini Node Banner if applicable */}
              {selectedNode.isMini && (
                <div className="p-3 rounded-xl bg-[#FBF6EE] border border-[#E5CFAF] flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#8C5C22]">Mini Thought Bubble</p>
                    <p className="text-[11px] text-[#75676C]">
                      Lightweight idea attached to a main node.
                    </p>
                  </div>
                  <button
                    onClick={() => promoteMiniNode(selectedNode.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#6B4C7A] text-white font-medium shrink-0 hover:opacity-95"
                  >
                    Promote
                  </button>
                </div>
              )}

              {/* Title & Delete */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-[#5C4E53]">Title / Thought</label>
                  {selectedNode.parentId && (
                    <button
                      onClick={() => deleteNode(selectedNode.id)}
                      className="text-[#B85D78] hover:underline flex items-center gap-0.5"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={selectedNode.title}
                  onChange={(e) => updateNodeField(selectedNode.id, { title: e.target.value })}
                  className="w-full p-2 rounded-xl bg-[#F8F4EC] border border-[#DFD4C3] focus:outline-none focus:border-[#6B4C7A]"
                />
              </div>

              {!selectedNode.isMini && (
                <>
                  {/* Semantic Theme Selector */}
                  <div>
                    <label className="block font-semibold text-[#5C4E53] mb-1.5">
                      Semantic Theme
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {Object.values(THEMES).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => updateNodeField(selectedNode.id, { theme: t.id })}
                          style={{
                            backgroundColor: t.bg,
                            borderColor: selectedNode.theme === t.id ? t.accent : t.border,
                            color: t.badgeText,
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-left font-medium transition ${
                            selectedNode.theme === t.id ? 'ring-1 ring-[#6B4C7A]' : ''
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scale, Horizon & Reference */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold text-[#5C4E53] mb-1">
                        Scale / Level
                      </label>
                      <select
                        value={selectedNode.scale || 'none'}
                        onChange={(e) => updateNodeField(selectedNode.id, { scale: e.target.value })}
                        className="w-full p-1.5 rounded-lg bg-[#F8F4EC] border border-[#DFD4C3]"
                      >
                        {SCALES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#5C4E53] mb-1">
                        Time Horizon
                      </label>
                      <input
                        type="text"
                        value={selectedNode.horizon || ''}
                        onChange={(e) =>
                          updateNodeField(selectedNode.id, { horizon: e.target.value })
                        }
                        placeholder="e.g., Year 2 Q1"
                        className="w-full p-1.5 rounded-lg bg-[#F8F4EC] border border-[#DFD4C3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#5C4E53] mb-1">
                      Literature Anchor / Citation
                    </label>
                    <input
                      type="text"
                      value={selectedNode.reference || ''}
                      onChange={(e) =>
                        updateNodeField(selectedNode.id, { reference: e.target.value })
                      }
                      placeholder="e.g., Doe et al., 2025 (DOI / Key finding)"
                      className="w-full p-1.5 rounded-lg bg-[#F8F4EC] border border-[#DFD4C3]"
                    />
                  </div>

                  {/* Theme Points */}
                  <div>
                    <label className="block font-semibold text-[#5C4E53] mb-1">Theme Points</label>
                    <div className="space-y-1.5 mb-2">
                      {selectedNode.themePoints.map((tp) => (
                        <div key={tp.id} className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={tp.text}
                            onChange={(e) =>
                              updateNodeField(selectedNode.id, {
                                themePoints: selectedNode.themePoints.map((item) =>
                                  item.id === tp.id ? { ...item, text: e.target.value } : item
                                ),
                              })
                            }
                            className="flex-1 px-2 py-1 rounded bg-[#F8F4EC] border border-[#DFD4C3]"
                          />
                          <button
                            onClick={() =>
                              updateNodeField(selectedNode.id, {
                                themePoints: selectedNode.themePoints.filter(
                                  (item) => item.id !== tp.id
                                ),
                              })
                            }
                            className="text-[#8A7B80] hover:text-[#B85D78]"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        updateNodeField(selectedNode.id, {
                          themePoints: [
                            ...selectedNode.themePoints,
                            { id: `tp-${Date.now()}`, text: 'New theme point', done: false },
                          ],
                        })
                      }
                      className="text-[#6B4C7A] font-medium hover:underline"
                    >
                      + Add Theme Point
                    </button>
                  </div>

                  {/* Images */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="font-semibold text-[#5C4E53]">Images & Figures</label>
                      <button
                        onClick={() => imageInputRef.current?.click()}
                        className="text-[#6B4C7A] font-medium hover:underline flex items-center gap-1"
                      >
                        <ImageIcon className="w-3 h-3" /> Upload
                      </button>
                    </div>
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const dataUrl = await compressImage(file);
                        updateNodeField(selectedNode.id, {
                          images: [...selectedNode.images, dataUrl],
                        });
                      }}
                    />
                  </div>

                  {/* Experiment Planner */}
                  <div className="p-3 rounded-xl bg-[#F1F6F2] border border-[#C1D4C6] space-y-2">
                    <div className="flex items-center gap-1.5 font-semibold text-[#37523E]">
                      <FlaskConical className="w-3.5 h-3.5" /> Experiment Planner
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Hypothesis..."
                      value={selectedNode.experiment?.hypothesis || ''}
                      onChange={(e) =>
                        updateNodeField(selectedNode.id, {
                          experiment: { ...selectedNode.experiment, hypothesis: e.target.value },
                        })
                      }
                      className="w-full p-1.5 rounded bg-white/80 border border-[#C1D4C6]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Protocol / Controls..."
                      value={selectedNode.experiment?.protocol || ''}
                      onChange={(e) =>
                        updateNodeField(selectedNode.id, {
                          experiment: { ...selectedNode.experiment, protocol: e.target.value },
                        })
                      }
                      className="w-full p-1.5 rounded bg-white/80 border border-[#C1D4C6]"
                    />
                  </div>

                  {/* Critical Appraisal */}
                  <div className="p-3 rounded-xl bg-[#FBF6EE] border border-[#E5CFAF] space-y-2">
                    <div className="flex items-center gap-1.5 font-semibold text-[#8C5C22]">
                      <Scale className="w-3.5 h-3.5" /> Critical Appraisal
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Strengths & supporting evidence..."
                      value={selectedNode.appraisal?.strengths || ''}
                      onChange={(e) =>
                        updateNodeField(selectedNode.id, {
                          appraisal: { ...selectedNode.appraisal, strengths: e.target.value },
                        })
                      }
                      className="w-full p-1.5 rounded bg-white/80 border border-[#E5CFAF]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Limitations, caveats & alternative interpretations..."
                      value={selectedNode.appraisal?.limitations || ''}
                      onChange={(e) =>
                        updateNodeField(selectedNode.id, {
                          appraisal: { ...selectedNode.appraisal, limitations: e.target.value },
                        })
                      }
                      className="w-full p-1.5 rounded bg-white/80 border border-[#E5CFAF]"
                    />
                  </div>
                </>
              )}

              {/* Node Comments */}
              <div>
                <label className="block font-semibold text-[#5C4E53] mb-1">
                  Notes & Comments ({selectedNode.comments.length})
                </label>
                <div className="space-y-1.5 mb-2">
                  {selectedNode.comments.map((c) => (
                    <div
                      key={c.id}
                      className="p-2 rounded-lg bg-[#F8F4EC] border border-[#E3D9C8] text-[#3D3337]"
                    >
                      <p>{c.text}</p>
                      <span className="text-[10px] text-[#8A7B80]">{c.createdAt}</span>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const input = e.target.elements.commentInput;
                    if (!input.value.trim()) return;
                    updateNodeField(selectedNode.id, {
                      comments: [
                        ...selectedNode.comments,
                        {
                          id: `c-${Date.now()}`,
                          text: input.value.trim(),
                          createdAt: new Date().toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          }),
                        },
                      ],
                    });
                    input.value = '';
                  }}
                  className="flex gap-1.5"
                >
                  <input
                    name="commentInput"
                    placeholder="Add a note..."
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#F8F4EC] border border-[#DFD4C3]"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 rounded-lg bg-[#6B4C7A] text-white font-medium"
                  >
                    Add
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* General Map Comments Tab */
            <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between text-xs">
              <div className="space-y-2">
                {mapData.generalComments.map((gc) => (
                  <div
                    key={gc.id}
                    className="p-2.5 rounded-xl bg-[#F8F4EC] border border-[#E3D9C8] space-y-1"
                  >
                    <p className="leading-relaxed text-[#2E262B]">{gc.text}</p>
                    <div className="flex items-center justify-between text-[10px] text-[#8A7B80]">
                      <span>{gc.createdAt}</span>
                      <button
                        onClick={() =>
                          commitMapUpdate((prev) => ({
                            ...prev,
                            generalComments: prev.generalComments.filter((item) => item.id !== gc.id),
                          }))
                        }
                        className="hover:text-[#B85D78]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.target.elements.generalInput;
                  if (!input.value.trim()) return;
                  commitMapUpdate((prev) => ({
                    ...prev,
                    generalComments: [
                      ...prev.generalComments,
                      {
                        id: `gc-${Date.now()}`,
                        text: input.value.trim(),
                        createdAt: new Date().toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        }),
                      },
                    ],
                  }));
                  input.value = '';
                }}
                className="mt-3 pt-3 border-t border-[#E3D9C8] flex gap-1.5"
              >
                <input
                  name="generalInput"
                  placeholder="Overarching thesis note..."
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#F8F4EC] border border-[#DFD4C3]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-[#6B4C7A] text-white font-medium"
                >
                  Post
                </button>
              </form>
            </div>
          )}
        </aside>
      </div>

      {/* Rapid Brainstorm Burst Modal */}
      {brainstormOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center z-50">
          <form
            onSubmit={handleBrainstormSubmit}
            className="w-96 p-5 rounded-2xl bg-[#FDFBF7] border border-[#D8CBB8] shadow-xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#B57C36]" /> Rapid Brainstorm Burst
              </h3>
              <button type="button" onClick={() => setBrainstormOpen(false)}>
                <X className="w-4 h-4 text-[#8A7B80]" />
              </button>
            </div>
            <p className="text-xs text-[#6B5E62]">
              Enter multiple thoughts (one per line or comma-separated) to spawn them around{' '}
              <b>{selectedNode?.title}</b>:
            </p>
            <textarea
              rows={4}
              autoFocus
              value={brainstormText}
              onChange={(e) => setBrainstormText(e.target.value)}
              placeholder={'e.g.\nTest temperature shift at 29°C\nCheck GAL4 driver expression\nVerify control sample size'}
              className="w-full p-2.5 rounded-xl bg-[#F8F4EC] border border-[#DFD4C3] text-xs focus:outline-none focus:border-[#6B4C7A]"
            />
            <label className="flex items-center gap-2 text-xs text-[#4E4347] cursor-pointer">
              <input
                type="checkbox"
                checked={brainstormAsMini}
                onChange={(e) => setBrainstormAsMini(e.target.checked)}
              />
              Create as lightweight Mini Thought bubbles
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setBrainstormOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs bg-[#EFE9DF]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#6B4C7A] text-white"
              >
                Spawn Thoughts
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Image Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-8"
        >
          <img
            src={lightboxImage}
            alt="Full view"
            className="max-w-full max-h-full rounded-xl shadow-2xl"
          />
        </div>
      )}

      {/* Toast Notification */}
      {statusToast && (
        <div className="fixed bottom-4 right-92 z-30 px-3.5 py-2 rounded-xl bg-[#2E262B] text-[#FDFBF7] text-xs shadow-lg">
          {statusToast}
        </div>
      )}
    </div>
  );
}
