import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

// --- Curated Warm Editorial Palette: Purple, Dusty Pink, Ochre & Botanical Green ---
const THEMES = {
  core: {
    id: 'core',
    label: 'Thesis / Core',
    emoji: '✦',
    bg: '#FDFBF7',
    border: '#6B4C7A',
    accent: '#563B63',
    badgeBg: '#EFE7F4',
    badgeText: '#563B63',
    wire: '#8E6FA0',
  },
  concept: {
    id: 'concept',
    label: 'Concept / Mechanism',
    emoji: '🧠',
    bg: '#FAF7FC',
    border: '#7E5A9B',
    accent: '#5E4078',
    badgeBg: '#EDE5F5',
    badgeText: '#5E4078',
    wire: '#9B7CB5',
  },
  experiment: {
    id: 'experiment',
    label: 'Experiment',
    emoji: '🧪',
    bg: '#F7FAF7',
    border: '#4A6B53',
    accent: '#395440',
    badgeBg: '#E4EFE6',
    badgeText: '#395440',
    wire: '#6B8F74',
  },
  appraisal: {
    id: 'appraisal',
    label: 'Critical Appraisal',
    emoji: '⚖️',
    bg: '#FCF8F2',
    border: '#B57C36',
    accent: '#8F5E22',
    badgeBg: '#F6EBD9',
    badgeText: '#8F5E22',
    wire: '#C9934E',
  },
  synthesis: {
    id: 'synthesis',
    label: 'Synthesis / Meld',
    emoji: '🧬',
    bg: '#FDF7F9',
    border: '#B85D78',
    accent: '#94435B',
    badgeBg: '#F6E5EA',
    badgeText: '#94435B',
    wire: '#CC7891',
  },
  milestone: {
    id: 'milestone',
    label: 'Long-Term Plan',
    emoji: '🗓️',
    bg: '#FAF9F4',
    border: '#6D8259',
    accent: '#4F613E',
    badgeBg: '#E9EFE2',
    badgeText: '#4F613E',
    wire: '#899E74',
  },
};

// --- Warm Sticky-Note Tints for Attached Mini Thought Nodes ---
const MINI_NODE_TINTS = {
  lavender: {
    id: 'lavender',
    label: 'Lavender',
    bg: '#F5EFFA',
    border: '#8E6FA0',
    text: '#463052',
    dot: '#7E5A9B',
  },
  blush: {
    id: 'blush',
    label: 'Dusty Rose',
    bg: '#FCF0F4',
    border: '#C97A91',
    text: '#6E2F42',
    dot: '#B85D78',
  },
  sage: {
    id: 'sage',
    label: 'Botanical Sage',
    bg: '#EFF6F0',
    border: '#6B8F74',
    text: '#2B4231',
    dot: '#4A6B53',
  },
  ochre: {
    id: 'ochre',
    label: 'Warm Ochre',
    bg: '#FBF3E6',
    border: '#C9934E',
    text: '#664114',
    dot: '#B57C36',
  },
};

const LINK_RELATIONS = [
  { id: 'supports', label: 'supports', color: '#4A6B53' },
  { id: 'contradicts', label: 'contradicts', color: '#B57C36' },
  { id: 'informs', label: 'informs', color: '#6B4C7A' },
  { id: 'melds', label: 'melds into', color: '#B85D78' },
];

const ANALYSIS_SCALES = [
  'Micro / Molecular',
  'Meso / Circuit',
  'Macro / System',
  'Theoretical',
];

const EXPERIMENT_STATUSES = ['Planned', 'Running', 'Analyzing', 'Completed'];
const CONFIDENCE_LEVELS = ['High Rigor', 'Moderate', 'Speculative'];

// --- Initial Starter Mindmap ---
const createInitialMindmap = () => ({
  version: 2,
  title: 'Doctoral Research Architecture',
  updatedAt: new Date().toISOString(),
  rootId: 'node-root',
  crossLinks: [
    {
      id: 'xl-1',
      fromId: 'node-3',
      toId: 'node-2',
      relation: 'contradicts',
    },
    {
      id: 'xl-2',
      fromId: 'node-1',
      toId: 'node-4',
      relation: 'melds',
    },
    {
      id: 'xl-3',
      fromId: 'node-2',
      toId: 'node-4',
      relation: 'melds',
    },
  ],
  generalComments: [
    {
      id: 'gc-1',
      author: 'PhD Research Log',
      text: 'Press M (or click the thought-bubble icon on any card) to attach draggable mini thought nodes directly to larger nodes. Press B to brainstorm branches, or L to cross-link.',
      createdAt: new Date().toISOString(),
    },
  ],
  nodes: {
    'node-root': {
      id: 'node-root',
      parentId: null,
      x: 520,
      y: 340,
      title: 'Doctoral Research Architecture',
      themeId: 'core',
      horizon: 'Years 1–3',
      scale: 'Macro / System',
      citation: '',
      themePoints: [
        { id: 'tp-1', text: 'Core thesis proposition & scope', done: true },
        { id: 'tp-2', text: 'Bridge mechanistic & systems-level chapters', done: false },
      ],
      miniNodes: [
        {
          id: 'mn-root-1',
          text: 'Check whether Chapter 3 needs a computational modeling pilot before defense.',
          tint: 'ochre',
          offsetX: -185,
          offsetY: -88,
          createdAt: new Date().toISOString(),
        },
      ],
      experiment: null,
      appraisal: null,
      image: null,
      comments: [
        {
          id: 'nc-1',
          text: 'Keep overarching dissertation narrative anchored to two testable mechanisms.',
          createdAt: new Date().toISOString(),
        },
      ],
      collapsed: false,
    },
    'node-1': {
      id: 'node-1',
      parentId: 'node-root',
      x: 920,
      y: 120,
      title: 'Mechanism A: Patterning & State',
      themeId: 'concept',
      horizon: 'Lit Review',
      scale: 'Micro / Molecular',
      citation: 'Author et al. (2024)',
      themePoints: [
        { id: 'tp-101', text: 'Conserved transcriptional cascade', done: true },
        { id: 'tp-102', text: 'Temporal window sensitivity', done: true },
      ],
      miniNodes: [
        {
          id: 'mn-1-1',
          text: 'Could chromatin accessibility prime this cascade earlier than E12.5?',
          tint: 'lavender',
          offsetX: 295,
          offsetY: -55,
          createdAt: new Date().toISOString(),
        },
      ],
      experiment: null,
      appraisal: {
        strengths: 'High genetic tractability and clean loss-of-function phenotypes.',
        limitations: 'Unclear how downstream circuit assembly compensates.',
        confidence: 'High Rigor',
      },
      image: null,
      comments: [],
      collapsed: false,
    },
    'node-2': {
      id: 'node-2',
      parentId: 'node-root',
      x: 920,
      y: 440,
      title: 'Study 1: Perturbation Assay',
      themeId: 'experiment',
      horizon: 'Q2–Q3',
      scale: 'Meso / Circuit',
      citation: '',
      themePoints: [
        { id: 'tp-201', text: 'Validate conditional driver line', done: true },
        { id: 'tp-202', text: 'Quantify live imaging time-series', done: false },
      ],
      miniNodes: [
        {
          id: 'mn-2-1',
          text: 'Order fresh tamoxifen stock & verify vehicle-only littermate controls.',
          tint: 'sage',
          offsetX: 295,
          offsetY: 110,
          createdAt: new Date().toISOString(),
        },
      ],
      experiment: {
        hypothesis: 'Transient perturbation during critical window alters downstream connectivity.',
        variables: 'IV: Pulse timing | DV: Branching morphology & functional output',
        status: 'Running',
      },
      appraisal: null,
      image: null,
      comments: [],
      collapsed: false,
    },
    'node-3': {
      id: 'node-3',
      parentId: 'node-root',
      x: 110,
      y: 220,
      title: 'Critique: Confound in Prior Model',
      themeId: 'appraisal',
      horizon: 'Chapter 2',
      scale: 'Meso / Circuit',
      citation: 'Smith & Doe (2023)',
      themePoints: [
        { id: 'tp-301', text: 'Developmental delay confound in constitutive mutants', done: true },
      ],
      miniNodes: [],
      experiment: null,
      appraisal: {
        strengths: 'Comprehensive single-cell atlas coverage.',
        limitations: 'Lacks acute temporal control to separate specification from maintenance.',
        confidence: 'High Rigor',
      },
      image: null,
      comments: [],
      collapsed: false,
    },
    'node-4': {
      id: 'node-4',
      parentId: 'node-root',
      x: 1320,
      y: 280,
      title: 'Unified Multi-Scale Model',
      themeId: 'synthesis',
      horizon: 'Thesis Core',
      scale: 'Theoretical',
      citation: '',
      themePoints: [
        { id: 'tp-401', text: 'Links molecular timing to emergent network architecture', done: false },
      ],
      miniNodes: [],
      experiment: null,
      appraisal: null,
      image: null,
      comments: [],
      collapsed: false,
    },
  },
});

// --- Utility Helpers ---
const generateId = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const formatTime = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
};

/**
 * Compresses an uploaded image file onto an offscreen canvas so embedded images
 * stay crisp while keeping `.mindmap` files fast and lightweight.
 */
const compressImageFile = (file, maxWidth = 720, quality = 0.82) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

// --- Crisp SF-Symbol-Inspired Inline Icons ---
const Icon = ({ name, size = 16, className = '' }) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
  };

  switch (name) {
    case 'plus':
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z" />
        </svg>
      );
    case 'folder':
      return (
        <svg {...props}>
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'save':
      return (
        <svg {...props}>
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
          <polyline points="7 3 7 8 15 8" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'image':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      );
    case 'message':
      return (
        <svg {...props}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'thought':
      return (
        <svg {...props}>
          <path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1.3 0-2.5-.3-3.6-.8L4 19.5l1.2-3.3C4.4 14.9 4 13.3 4 11.5 4 7.4 7.6 4 12 4s8 3.4 8 7.5Z" />
          <path d="M9 11.5h6M12 8.5v6" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props}>
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'layout':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <line x1="14.1" y1="9.9" x2="17.6" y2="6.4" />
          <line x1="9.9" y1="14.1" x2="6.4" y2="17.6" />
          <line x1="14.1" y1="14.1" x2="17.6" y2="17.6" />
        </svg>
      );
    case 'center':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M3 12h3M18 12h3M12 3v3M12 18v3" />
        </svg>
      );
    case 'sidebar':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'filePlus':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      );
    case 'link':
      return (
        <svg {...props}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case 'merge':
      return (
        <svg {...props}>
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M6 9v6" />
          <path d="M6 9a9 9 0 0 0 9 9" />
        </svg>
      );
    case 'menuBarNode':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" />
          <line x1="14" y1="10.2" x2="17.4" y2="7.4" />
          <line x1="10" y1="13.8" x2="6.6" y2="16.6" />
          <line x1="14" y1="13.8" x2="17.4" y2="16.6" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...props}>
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    default:
      return null;
  }
};

export default function App() {
  // --- Core Mindmap State ---
  const [mindmap, setMindmap] = useState(() => {
    try {
      const cached = localStorage.getItem('luminamap_autosave_v1');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.nodes && parsed.rootId) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return createInitialMindmap();
  });

  const [selectedNodeId, setSelectedNodeId] = useState('node-root');
  const [multiSelectedIds, setMultiSelectedIds] = useState([]);
  const [linkingFromId, setLinkingFromId] = useState(null);
  const [pendingRelation, setPendingRelation] = useState('supports');
  const [themeFilter, setThemeFilter] = useState('all');
  const [brainstormOpen, setBrainstormOpen] = useState(false);
  const [brainstormInput, setBrainstormInput] = useState('');
  const [editingNodeId, setEditingNodeId] = useState(null);
  const [rightTab, setRightTab] = useState('node'); // 'node' | 'general'
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState(null);

  // --- Mini Thought Nodes State (Dragging & Inline Editing on Canvas) ---
  const [draggingMiniNode, setDraggingMiniNode] = useState(null); // { parentId, miniId }
  const miniDragOffsetRef = useRef({ x: 0, y: 0 });
  const [editingMiniNodeId, setEditingMiniNodeId] = useState(null);
  const [newMiniThoughtText, setNewMiniThoughtText] = useState('');
  const [newMiniThoughtTint, setNewMiniThoughtTint] = useState('lavender');

  // --- macOS Menu Bar Quick-Capture & Native Bridge State ---
  const [quickCaptureOpen, setQuickCaptureOpen] = useState(false);
  const [menuBarSetupOpen, setMenuBarSetupOpen] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickThemeId, setQuickThemeId] = useState('concept');
  const [quickParentId, setQuickParentId] = useState('node-root');
  const [quickNote, setQuickNote] = useState('');
  const quickInputRef = useRef(null);

  // Detect if launched inside a macOS Menu Bar popover container (?mode=menubar)
  const isMenuBarPopoverMode = useMemo(() => {
    try {
      return new URLSearchParams(window.location.search).get('mode') === 'menubar';
    } catch {
      return false;
    }
  }, []);

  // --- File Persistence State ---
  const [fileHandle, setFileHandle] = useState(null);
  const [fileName, setFileName] = useState('Creative Studio Vision.mindmap');
  const [isDirty, setIsDirty] = useState(false);
  const [autoSaveToDisk, setAutoSaveToDisk] = useState(true);
  const [toast, setToast] = useState(null);
  const [confirmNewOpen, setConfirmNewOpen] = useState(false);
  const fileInputRef = useRef(null);

  // --- Viewport (Pan & Zoom) State ---
  const [viewport, setViewport] = useState({ x: 80, y: 40, zoom: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });
  const canvasContainerRef = useRef(null);

  // --- Node Dragging State ---
  const [draggingNode, setDraggingNode] = useState(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  // --- Form Inputs inside Inspector ---
  const [newThemePoint, setNewThemePoint] = useState('');
  const [newNodeComment, setNewNodeComment] = useState('');
  const [newGeneralComment, setNewGeneralComment] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);

  const showToast = useCallback((message, tone = 'neutral') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Keep quick-capture parent synced to currently selected node when opening
  useEffect(() => {
    if (quickCaptureOpen || isMenuBarPopoverMode) {
      setQuickParentId(selectedNodeId || mindmap.rootId);
      setTimeout(() => quickInputRef.current?.focus(), 40);
    }
  }, [quickCaptureOpen, isMenuBarPopoverMode, selectedNodeId, mindmap.rootId]);

  // --- Local Storage Backup & Continuous Disk File Sync ---
  useEffect(() => {
    try {
      localStorage.setItem('luminamap_autosave_v1', JSON.stringify(mindmap));
    } catch {
      // Ignore quota exceeded if huge images
    }
  }, [mindmap]);

  // --- Cross-Window Sync for macOS Menu Bar Companion / Shortcuts ---
  useEffect(() => {
    let channel = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      channel = new BroadcastChannel('luminamap_menubar_channel');
      channel.onmessage = (event) => {
        if (event.data?.type === 'SYNC_MINDMAP' && event.data.payload) {
          setMindmap(event.data.payload);
          setIsDirty(true);
          if (event.data.toastMessage) {
            showToast(event.data.toastMessage, 'success');
          }
        }
      };
    }

    const handleStorageSync = (e) => {
      if (e.key === 'luminamap_autosave_v1' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && parsed.nodes && parsed.rootId) {
            setMindmap(parsed);
            setIsDirty(true);
          }
        } catch {
          // Ignore malformed external write
        }
      }
    };

    window.addEventListener('storage', handleStorageSync);
    return () => {
      if (channel) channel.close();
      window.removeEventListener('storage', handleStorageSync);
    };
  }, [showToast]);

  const writeToFileHandle = useCallback(
    async (handle, data) => {
      try {
        const writable = await handle.createWritable();
        await writable.write(JSON.stringify(data, null, 2));
        await writable.close();
        setIsDirty(false);
        return true;
      } catch (err) {
        console.error('Disk write failed:', err);
        return false;
      }
    },
    []
  );

  // Continuous auto-save when connected to a local macOS file handle
  useEffect(() => {
    if (!isDirty || !fileHandle || !autoSaveToDisk) return;
    const timer = setTimeout(async () => {
      const ok = await writeToFileHandle(fileHandle, mindmap);
      if (ok) {
        showToast(`Synced to ${fileName}`, 'success');
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [isDirty, fileHandle, autoSaveToDisk, mindmap, fileName, writeToFileHandle, showToast]);

  // --- Mutator Helper ---
  const updateMindmap = useCallback((updater) => {
    setMindmap((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return {
        ...next,
        updatedAt: new Date().toISOString(),
      };
    });
    setIsDirty(true);
  }, []);

  // =========================================================================
  // MINI THOUGHT NODES: Add, Update, Reposition & Remove
  // =========================================================================
  const addMiniThoughtNode = useCallback(
    (parentId, customText = '', tint = 'lavender', autoEdit = true) => {
      const parent = mindmap.nodes[parentId];
      if (!parent) return;

      const existingMinis = parent.miniNodes || [];
      // Place mini thought nodes in neat orbital slots around the parent card
      const orbitalPresets = [
        { offsetX: -195, offsetY: -65 },
        { offsetX: 292, offsetY: -52 },
        { offsetX: -195, offsetY: 72 },
        { offsetX: 292, offsetY: 78 },
        { offsetX: 40, offsetY: -102 },
        { offsetX: 40, offsetY: 148 },
      ];
      const slot = orbitalPresets[existingMinis.length % orbitalPresets.length];
      const jitter = Math.floor(existingMinis.length / orbitalPresets.length) * 26;

      const newMiniId = generateId('mn');
      const newMini = {
        id: newMiniId,
        text: customText,
        tint: MINI_NODE_TINTS[tint] ? tint : 'lavender',
        offsetX: slot.offsetX + jitter,
        offsetY: slot.offsetY + jitter,
        createdAt: new Date().toISOString(),
      };

      updateMindmap((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [parentId]: {
            ...prev.nodes[parentId],
            collapsed: false,
            miniNodes: [...(prev.nodes[parentId].miniNodes || []), newMini],
          },
        },
      }));

      setSelectedNodeId(parentId);
      if (autoEdit) {
        setEditingMiniNodeId(newMiniId);
      }
      return newMiniId;
    },
    [mindmap.nodes, updateMindmap]
  );

  const updateMiniThoughtNode = useCallback(
    (parentId, miniId, patch) => {
      updateMindmap((prev) => {
        const parent = prev.nodes[parentId];
        if (!parent) return prev;
        return {
          ...prev,
          nodes: {
            ...prev.nodes,
            [parentId]: {
              ...parent,
              miniNodes: (parent.miniNodes || []).map((m) =>
                m.id === miniId ? { ...m, ...patch } : m
              ),
            },
          },
        };
      });
    },
    [updateMindmap]
  );

  const deleteMiniThoughtNode = useCallback(
    (parentId, miniId) => {
      updateMindmap((prev) => {
        const parent = prev.nodes[parentId];
        if (!parent) return prev;
        return {
          ...prev,
          nodes: {
            ...prev.nodes,
            [parentId]: {
              ...parent,
              miniNodes: (parent.miniNodes || []).filter((m) => m.id !== miniId),
            },
          },
        };
      });
      if (editingMiniNodeId === miniId) setEditingMiniNodeId(null);
    },
    [editingMiniNodeId, updateMindmap]
  );

  // --- Programmatic Node Insertion (Used by Quick Capture, URL Hooks & Native Bridge) ---
  const insertNodeFromExternal = useCallback(
    ({ title, themeId = 'concept', parentId = null, note = '' }) => {
      const trimmed = (title || '').trim();
      if (!trimmed) return null;

      let createdId = generateId('node');
      setMindmap((prev) => {
        const targetParentId =
          parentId && prev.nodes[parentId] ? parentId : prev.rootId;
        const parent = prev.nodes[targetParentId];
        if (!parent) return prev;

        const siblings = Object.values(prev.nodes).filter(
          (n) => n.parentId === targetParentId
        );
        const direction =
          parent.parentId === null
            ? siblings.length % 2 === 0
              ? 1
              : -1
            : parent.x >= (prev.nodes[parent.parentId]?.x || 0)
            ? 1
            : -1;

        const offsetY = (siblings.length - Math.floor(siblings.length / 2)) * 135;
        const validTheme = THEMES[themeId] ? themeId : 'concept';
        const noteTrimmed = (note || '').trim();

        const newNode = {
          id: createdId,
          parentId: targetParentId,
          x: parent.x + direction * 340,
          y: parent.y + offsetY + (siblings.length === 0 ? 0 : 45),
          title: trimmed,
          themeId: validTheme,
          horizon: '',
          scale: parent.scale || '',
          citation: '',
          themePoints: [],
          miniNodes: [],
          experiment:
            validTheme === 'experiment'
              ? { hypothesis: noteTrimmed, variables: '', status: 'Planned' }
              : null,
          appraisal:
            validTheme === 'appraisal'
              ? { strengths: '', limitations: noteTrimmed, confidence: 'Moderate' }
              : null,
          image: null,
          comments:
            noteTrimmed && validTheme !== 'experiment' && validTheme !== 'appraisal'
              ? [
                  {
                    id: generateId('nc'),
                    text: noteTrimmed,
                    createdAt: new Date().toISOString(),
                  },
                ]
              : [],
          collapsed: false,
        };

        const nextState = {
          ...prev,
          updatedAt: new Date().toISOString(),
          nodes: {
            ...prev.nodes,
            [targetParentId]: { ...prev.nodes[targetParentId], collapsed: false },
            [createdId]: newNode,
          },
        };

        try {
          localStorage.setItem('luminamap_autosave_v1', JSON.stringify(nextState));
          if ('BroadcastChannel' in window) {
            const bc = new BroadcastChannel('luminamap_menubar_channel');
            bc.postMessage({
              type: 'SYNC_MINDMAP',
              payload: nextState,
              toastMessage: `Added "${trimmed}" from macOS Menu Bar`,
            });
            bc.close();
          }
        } catch {
          // Ignore storage/channel errors
        }

        return nextState;
      });

      setIsDirty(true);
      setSelectedNodeId(createdId);
      setRightTab('node');
      return createdId;
    },
    []
  );

  // Expose Native Bridge for macOS NSStatusBar / WKWebView / Electron / Tauri Containers
  useEffect(() => {
    window.LuminaMapBridge = {
      quickAddNode: (payload) => {
        const id = insertNodeFromExternal(payload || {});
        if (id && payload?.title) {
          showToast(`Added "${payload.title}" via macOS Menu Bar`, 'success');
        }
        return id;
      },
      openQuickCapture: (prefill = {}) => {
        if (prefill.title) setQuickTitle(prefill.title);
        if (prefill.themeId && THEMES[prefill.themeId]) setQuickThemeId(prefill.themeId);
        if (prefill.note) setQuickNote(prefill.note);
        setQuickCaptureOpen(true);
      },
      getNodesSummary: () =>
        Object.values(mindmap.nodes).map((n) => ({
          id: n.id,
          title: n.title,
          themeId: n.themeId,
        })),
    };
    return () => {
      delete window.LuminaMapBridge;
    };
  }, [insertNodeFromExternal, mindmap.nodes, showToast]);

  // Handle Deep-Link URL Triggers from macOS Shortcuts / Menu Bar (?action=add-node&title=...&auto=1)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const action = params.get('action') || (params.get('capture') === '1' ? 'add-node' : null);
      if (action === 'add-node') {
        const incomingTitle = params.get('title') || '';
        const incomingTheme = params.get('theme') || 'concept';
        const incomingParent = params.get('parent') || null;
        const incomingNote = params.get('note') || '';
        const autoCommit = params.get('auto') === '1';

        if (autoCommit && incomingTitle.trim()) {
          insertNodeFromExternal({
            title: incomingTitle,
            themeId: incomingTheme,
            parentId: incomingParent,
            note: incomingNote,
          });
          showToast(`Captured "${incomingTitle.trim()}" from macOS Menu Bar`, 'success');
        } else {
          if (incomingTitle) setQuickTitle(incomingTitle);
          if (THEMES[incomingTheme]) setQuickThemeId(incomingTheme);
          if (incomingParent) setQuickParentId(incomingParent);
          if (incomingNote) setQuickNote(incomingNote);
          setQuickCaptureOpen(true);
        }

        // Clean query parameters so refreshing doesn't duplicate the capture
        if (params.get('mode') !== 'menubar') {
          window.history.replaceState({}, '', window.location.pathname);
        }
      }
    } catch {
      // Ignore URL parse errors in sandboxed frames
    }
  }, [insertNodeFromExternal, showToast]);

  // --- File Operations (Open, Save, Save As, Download Fallback) ---
  const triggerDownloadFallback = useCallback(
    (data, targetName) => {
      const cleanName = targetName.endsWith('.mindmap')
        ? targetName
        : `${targetName.replace(/\.json$/i, '')}.mindmap`;
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = cleanName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setFileName(cleanName);
      setIsDirty(false);
      showToast(`Saved "${cleanName}" to Downloads`, 'success');
    },
    [showToast]
  );

  const handleSaveAs = useCallback(async () => {
    const suggestedName = `${(mindmap.title || 'Untitled').trim()}.mindmap`;
    if (typeof window.showSaveFilePicker === 'function') {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName,
          types: [
            {
              description: 'LuminaMind Map File',
              accept: { 'application/json': ['.mindmap', '.json'] },
            },
          ],
        });
        setFileHandle(handle);
        setFileName(handle.name);
        const ok = await writeToFileHandle(handle, mindmap);
        if (ok) showToast(`Connected & saved to ${handle.name}`, 'success');
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
        // Fall through to standard download if blocked by iframe sandbox
      }
    }
    triggerDownloadFallback(mindmap, suggestedName);
  }, [mindmap, writeToFileHandle, triggerDownloadFallback, showToast]);

  const handleSave = useCallback(async () => {
    if (fileHandle) {
      const ok = await writeToFileHandle(fileHandle, mindmap);
      if (ok) {
        showToast(`Saved to ${fileName}`, 'success');
        return;
      }
    }
    await handleSaveAs();
  }, [fileHandle, fileName, mindmap, writeToFileHandle, handleSaveAs, showToast]);

  const handleOpenFile = useCallback(async () => {
    if (typeof window.showOpenFilePicker === 'function') {
      try {
        const [handle] = await window.showOpenFilePicker({
          types: [
            {
              description: 'LuminaMind Map File',
              accept: { 'application/json': ['.mindmap', '.json'] },
            },
          ],
        });
        const file = await handle.getFile();
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!parsed.nodes || !parsed.rootId) {
          showToast('Invalid mindmap file structure', 'error');
          return;
        }
        setMindmap(parsed);
        setFileHandle(handle);
        setFileName(handle.name);
        setSelectedNodeId(parsed.rootId);
        setIsDirty(false);
        showToast(`Opened ${handle.name} (Live editing active)`, 'success');
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
        // Fallback to hidden <input type="file">
      }
    }
    fileInputRef.current?.click();
  }, [showToast]);

  const handleLegacyFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.nodes || !parsed.rootId) {
          showToast('Invalid mindmap file format', 'error');
          return;
        }
        setMindmap(parsed);
        setFileHandle(null);
        setFileName(file.name);
        setSelectedNodeId(parsed.rootId);
        setIsDirty(false);
        showToast(`Loaded "${file.name}"`, 'success');
      } catch {
        showToast('Could not parse mindmap file', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCreateNewMap = () => {
    const fresh = {
      version: 2,
      title: 'Untitled Mindmap',
      updatedAt: new Date().toISOString(),
      rootId: 'node-root',
      crossLinks: [],
      generalComments: [],
      nodes: {
        'node-root': {
          id: 'node-root',
          parentId: null,
          x: 540,
          y: 340,
          title: 'Central Thesis / Question',
          themeId: 'core',
          horizon: '',
          scale: '',
          citation: '',
          themePoints: [],
          miniNodes: [],
          experiment: null,
          appraisal: null,
          image: null,
          comments: [],
          collapsed: false,
        },
      },
    };
    setMindmap(fresh);
    setFileHandle(null);
    setFileName('Untitled Mindmap.mindmap');
    setSelectedNodeId('node-root');
    setViewport({ x: 80, y: 40, zoom: 1 });
    setIsDirty(false);
    setConfirmNewOpen(false);
    showToast('Started a fresh mindmap canvas');
  };

  // --- Node Creation, Deletion & Auto-Layout ---
  const addChildNode = useCallback(
    (parentId, customTitle = null) => {
      const parent = mindmap.nodes[parentId];
      if (!parent) return;

      const siblings = Object.values(mindmap.nodes).filter(
        (n) => n.parentId === parentId
      );
      const direction =
        parent.parentId === null
          ? siblings.length % 2 === 0
            ? 1
            : -1
          : parent.x >= (mindmap.nodes[parent.parentId]?.x || 0)
          ? 1
          : -1;

      const offsetY = (siblings.length - Math.floor(siblings.length / 2)) * 135;
      const newId = generateId('node');
      const themeKeys = ['concept', 'experiment', 'appraisal', 'milestone', 'synthesis'];
      const nextTheme = themeKeys[siblings.length % themeKeys.length];

      const newNode = {
        id: newId,
        parentId,
        x: parent.x + direction * 340,
        y: parent.y + offsetY + (siblings.length === 0 ? 0 : 45),
        title: customTitle || 'New Research Note',
        themeId: nextTheme,
        horizon: '',
        scale: parent.scale || '',
        citation: '',
        themePoints: [],
        miniNodes: [],
        experiment:
          nextTheme === 'experiment'
            ? { hypothesis: '', variables: '', status: 'Planned' }
            : null,
        appraisal:
          nextTheme === 'appraisal'
            ? { strengths: '', limitations: '', confidence: 'Moderate' }
            : null,
        image: null,
        comments: [],
        collapsed: false,
      };

      updateMindmap((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [parentId]: { ...prev.nodes[parentId], collapsed: false },
          [newId]: newNode,
        },
      }));

      setSelectedNodeId(newId);
      if (!customTitle) setEditingNodeId(newId);
      setRightTab('node');
    },
    [mindmap.nodes, updateMindmap]
  );

  // Rapid-Fire Brainstorm Burst (spawns multiple child nodes from comma/newline list)
  const handleBrainstormBurst = (e) => {
    e.preventDefault();
    const parent = mindmap.nodes[selectedNodeId] || mindmap.nodes[mindmap.rootId];
    if (!parent) return;

    const items = brainstormInput
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (items.length === 0) return;

    const existingSiblings = Object.values(mindmap.nodes).filter(
      (n) => n.parentId === parent.id
    );
    const direction =
      parent.parentId === null
        ? 1
        : parent.x >= (mindmap.nodes[parent.parentId]?.x || 0)
        ? 1
        : -1;

    const themeKeys = ['concept', 'experiment', 'appraisal', 'milestone', 'synthesis'];
    const createdNodes = {};
    let lastId = selectedNodeId;

    items.forEach((itemTitle, idx) => {
      const totalIdx = existingSiblings.length + idx;
      const newId = generateId('node');
      lastId = newId;
      const nextTheme = themeKeys[totalIdx % themeKeys.length];
      const spreadY = (idx - (items.length - 1) / 2) * 125;

      createdNodes[newId] = {
        id: newId,
        parentId: parent.id,
        x: parent.x + direction * 350,
        y: Math.round(parent.y + spreadY),
        title: itemTitle,
        themeId: nextTheme,
        horizon: '',
        scale: parent.scale || '',
        citation: '',
        themePoints: [],
        miniNodes: [],
        experiment:
          nextTheme === 'experiment'
            ? { hypothesis: '', variables: '', status: 'Planned' }
            : null,
        appraisal:
          nextTheme === 'appraisal'
            ? { strengths: '', limitations: '', confidence: 'Moderate' }
            : null,
        image: null,
        comments: [],
        collapsed: false,
      };
    });

    updateMindmap((prev) => ({
      ...prev,
      nodes: {
        ...prev.nodes,
        [parent.id]: { ...prev.nodes[parent.id], collapsed: false },
        ...createdNodes,
      },
    }));

    setBrainstormInput('');
    setBrainstormOpen(false);
    setSelectedNodeId(lastId);
    showToast(`Added ${items.length} brainstormed ideas`, 'success');
  };

  // Menu Bar Quick-Capture Node Creation
  const handleQuickCaptureSubmit = (e) => {
    e.preventDefault();
    const trimmed = quickTitle.trim();
    if (!trimmed) return;

    const createdId = insertNodeFromExternal({
      title: trimmed,
      themeId: quickThemeId,
      parentId: quickParentId,
      note: quickNote,
    });

    if (createdId) {
      setQuickTitle('');
      setQuickNote('');
      setQuickCaptureOpen(false);
      showToast(`Captured "${trimmed}"`, 'success');
    }
  };

  const deleteNodeSubtree = useCallback(
    (targetId) => {
      if (targetId === mindmap.rootId) {
        showToast('Cannot delete the central root node', 'error');
        return;
      }
      const toDelete = new Set([targetId]);
      let added = true;
      while (added) {
        added = false;
        for (const n of Object.values(mindmap.nodes)) {
          if (n.parentId && toDelete.has(n.parentId) && !toDelete.has(n.id)) {
            toDelete.add(n.id);
            added = true;
          }
        }
      }

      const parentId = mindmap.nodes[targetId]?.parentId || mindmap.rootId;
      updateMindmap((prev) => {
        const nextNodes = { ...prev.nodes };
        toDelete.forEach((id) => delete nextNodes[id]);
        const nextCrossLinks = (prev.crossLinks || []).filter(
          (xl) => !toDelete.has(xl.fromId) && !toDelete.has(xl.toId)
        );
        return { ...prev, nodes: nextNodes, crossLinks: nextCrossLinks };
      });
      setMultiSelectedIds((prev) => prev.filter((id) => !toDelete.has(id)));
      setSelectedNodeId(parentId);
      showToast('Branch removed');
    },
    [mindmap.nodes, mindmap.rootId, updateMindmap, showToast]
  );

  // --- Cross-Link Creation & Removal ---
  const createCrossLink = useCallback(
    (fromId, toId, relation = pendingRelation) => {
      if (!fromId || !toId || fromId === toId) return;
      const exists = (mindmap.crossLinks || []).some(
        (xl) =>
          (xl.fromId === fromId && xl.toId === toId) ||
          (xl.fromId === toId && xl.toId === fromId)
      );
      if (exists) {
        showToast('These ideas are already linked');
        return;
      }
      const newLink = {
        id: generateId('xl'),
        fromId,
        toId,
        relation,
      };
      updateMindmap((prev) => ({
        ...prev,
        crossLinks: [...(prev.crossLinks || []), newLink],
      }));
      showToast(`Linked ideas (${relation})`, 'success');
    },
    [mindmap.crossLinks, pendingRelation, updateMindmap, showToast]
  );

  const removeCrossLink = useCallback(
    (linkId) => {
      updateMindmap((prev) => ({
        ...prev,
        crossLinks: (prev.crossLinks || []).filter((xl) => xl.id !== linkId),
      }));
    },
    [updateMindmap]
  );

  // --- Meld / Synthesize Multiple Ideas into a Unified Concept ---
  const handleMeldIdeas = useCallback(
    (sourceIds) => {
      const uniqueIds = Array.from(new Set(sourceIds)).filter(
        (id) => mindmap.nodes[id]
      );
      if (uniqueIds.length < 2) {
        showToast('Shift+Click at least 2 nodes to meld ideas', 'error');
        return;
      }

      const sources = uniqueIds.map((id) => mindmap.nodes[id]);
      const avgX = Math.round(
        sources.reduce((sum, n) => sum + n.x, 0) / sources.length + 280
      );
      const avgY = Math.round(
        sources.reduce((sum, n) => sum + n.y, 0) / sources.length
      );

      const newId = generateId('node');
      const combinedPoints = sources.slice(0, 3).map((n) => ({
        id: generateId('tp'),
        text: `Integrates: ${n.title}`,
        done: false,
      }));

      const meldedNode = {
        id: newId,
        parentId: sources[0].parentId || mindmap.rootId,
        x: avgX,
        y: avgY,
        title: `Synthesis: ${sources
          .slice(0, 2)
          .map((s) => s.title.split(':')[0].trim())
          .join(' × ')}`,
        themeId: 'synthesis',
        horizon: 'Synthesis',
        scale: sources[0].scale || 'Theoretical',
        citation: '',
        themePoints: combinedPoints,
        miniNodes: [],
        experiment: null,
        appraisal: {
          strengths: 'Bridges separate lines of evidence.',
          limitations: 'Requires empirical validation of interaction term.',
          confidence: 'Speculative',
        },
        image: null,
        comments: [
          {
            id: generateId('nc'),
            text: `Melded from: ${sources.map((s) => s.title).join(' + ')}`,
            createdAt: new Date().toISOString(),
          },
        ],
        collapsed: false,
      };

      const meldLinks = sources.map((src) => ({
        id: generateId('xl'),
        fromId: src.id,
        toId: newId,
        relation: 'melds',
      }));

      updateMindmap((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [newId]: meldedNode,
        },
        crossLinks: [...(prev.crossLinks || []), ...meldLinks],
      }));

      setMultiSelectedIds([]);
      setSelectedNodeId(newId);
      setEditingNodeId(newId);
      setRightTab('node');
      showToast(`Melded ${sources.length} ideas into a synthesis node`, 'success');
    },
    [mindmap.nodes, mindmap.rootId, updateMindmap, showToast]
  );

  // Clean balanced tree auto-layout
  const handleAutoLayout = useCallback(() => {
    const root = mindmap.nodes[mindmap.rootId];
    if (!root) return;

    const childrenMap = {};
    Object.values(mindmap.nodes).forEach((n) => {
      if (n.parentId) {
        if (!childrenMap[n.parentId]) childrenMap[n.parentId] = [];
        childrenMap[n.parentId].push(n.id);
      }
    });

    const nextNodes = { ...mindmap.nodes };
    const rootX = 560;
    const rootY = 360;
    nextNodes[root.id] = { ...root, x: rootX, y: rootY };

    const topChildren = childrenMap[root.id] || [];
    const rightBranch = topChildren.filter((_, idx) => idx % 2 === 0);
    const leftBranch = topChildren.filter((_, idx) => idx % 2 === 1);

    const layoutSubtree = (nodeId, depth, dir, yCursor) => {
      const kids = childrenMap[nodeId] || [];
      const node = nextNodes[nodeId];
      const estimatedHeight = node?.image ? 240 : 145;

      if (kids.length === 0 || node.collapsed) {
        nextNodes[nodeId] = {
          ...node,
          x: rootX + dir * depth * 340,
          y: yCursor,
        };
        return yCursor + estimatedHeight;
      }

      let currentY = yCursor;
      const kidCenters = [];
      for (const kidId of kids) {
        const startY = currentY;
        currentY = layoutSubtree(kidId, depth + 1, dir, currentY);
        kidCenters.push(nextNodes[kidId].y);
        if (currentY === startY) currentY += estimatedHeight;
      }

      const avgY =
        kidCenters.reduce((sum, val) => sum + val, 0) / kidCenters.length;
      nextNodes[nodeId] = {
        ...node,
        x: rootX + dir * depth * 340,
        y: avgY,
      };
      return currentY;
    };

    let rightY = rootY - (rightBranch.length * 140) / 2;
    rightBranch.forEach((id) => {
      rightY = layoutSubtree(id, 1, 1, rightY);
    });

    let leftY = rootY - (leftBranch.length * 140) / 2;
    leftBranch.forEach((id) => {
      leftY = layoutSubtree(id, 1, -1, leftY);
    });

    updateMindmap((prev) => ({ ...prev, nodes: nextNodes }));
    setViewport({ x: 60, y: 40, zoom: 0.92 });
    showToast('Arranged nodes cleanly', 'success');
  }, [mindmap.nodes, mindmap.rootId, updateMindmap, showToast]);

  const centerOnRoot = useCallback(() => {
    const root = mindmap.nodes[mindmap.rootId];
    if (!root || !canvasContainerRef.current) return;
    const rect = canvasContainerRef.current.getBoundingClientRect();
    setViewport({
      x: rect.width / 2 - root.x - 120,
      y: rect.height / 2 - root.y - 60,
      zoom: 1,
    });
  }, [mindmap.nodes, mindmap.rootId]);

  // --- Keyboard Shortcuts (macOS style) ---
  useEffect(() => {
    const onKeyDown = (e) => {
      const isInput =
        ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) ||
        document.activeElement?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSave();
        return;
      }

      // macOS Menu Bar Quick Capture Shortcut (Cmd+Shift+N or Alt+Space)
      if (
        ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'n') ||
        (e.altKey && e.code === 'Space')
      ) {
        e.preventDefault();
        setQuickCaptureOpen((prev) => !prev);
        return;
      }

      if (isInput) return;

      if (e.key === 'Tab' && selectedNodeId) {
        e.preventDefault();
        addChildNode(selectedNodeId);
      } else if (e.key.toLowerCase() === 'm' && selectedNodeId) {
        // Attach a mini thought node to the currently selected larger node
        e.preventDefault();
        addMiniThoughtNode(selectedNodeId, '', 'lavender', true);
      } else if (e.key.toLowerCase() === 'b' && selectedNodeId) {
        e.preventDefault();
        setBrainstormOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'l' && selectedNodeId) {
        e.preventDefault();
        setLinkingFromId((prev) => (prev ? null : selectedNodeId));
      } else if (e.key === 'Escape') {
        setLinkingFromId(null);
        setBrainstormOpen(false);
        setQuickCaptureOpen(false);
        setMenuBarSetupOpen(false);
        setEditingMiniNodeId(null);
        setMultiSelectedIds([]);
      } else if (e.key === 'Enter' && selectedNodeId) {
        e.preventDefault();
        const current = mindmap.nodes[selectedNodeId];
        if (current?.parentId) {
          addChildNode(current.parentId);
        } else {
          addChildNode(selectedNodeId);
        }
      } else if (
        (e.key === 'Backspace' || e.key === 'Delete') &&
        selectedNodeId &&
        selectedNodeId !== mindmap.rootId
      ) {
        e.preventDefault();
        deleteNodeSubtree(selectedNodeId);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    selectedNodeId,
    mindmap.nodes,
    mindmap.rootId,
    addChildNode,
    addMiniThoughtNode,
    deleteNodeSubtree,
    handleSave,
  ]);

  // --- Canvas Panning & Zooming ---
  const handleCanvasMouseDown = (e) => {
    if (
      e.target.closest('[data-node-card="true"]') ||
      e.target.closest('[data-mini-node="true"]')
    ) {
      return;
    }
    setEditingNodeId(null);
    setEditingMiniNodeId(null);
    setLinkingFromId(null);
    if (!e.shiftKey) setMultiSelectedIds([]);
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX - viewport.x,
      y: e.clientY - viewport.y,
    };
  };

  const handleCanvasMouseMove = (e) => {
    // Dragging an attached mini thought node around its parent node
    if (draggingMiniNode) {
      const { parentId, miniId } = draggingMiniNode;
      const parent = mindmap.nodes[parentId];
      if (!parent) return;
      const nextOffsetX = Math.round(
        (e.clientX - viewport.x) / viewport.zoom -
          parent.x -
          miniDragOffsetRef.current.x
      );
      const nextOffsetY = Math.round(
        (e.clientY - viewport.y) / viewport.zoom -
          parent.y -
          miniDragOffsetRef.current.y
      );
      setMindmap((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [parentId]: {
            ...prev.nodes[parentId],
            miniNodes: (prev.nodes[parentId].miniNodes || []).map((m) =>
              m.id === miniId
                ? { ...m, offsetX: nextOffsetX, offsetY: nextOffsetY }
                : m
            ),
          },
        },
      }));
      setIsDirty(true);
      return;
    }

    if (draggingNode) {
      const newX = (e.clientX - viewport.x) / viewport.zoom - dragOffsetRef.current.x;
      const newY = (e.clientY - viewport.y) / viewport.zoom - dragOffsetRef.current.y;
      setMindmap((prev) => ({
        ...prev,
        nodes: {
          ...prev.nodes,
          [draggingNode]: {
            ...prev.nodes[draggingNode],
            x: Math.round(newX),
            y: Math.round(newY),
          },
        },
      }));
      setIsDirty(true);
      return;
    }

    if (isPanning) {
      setViewport((prev) => ({
        ...prev,
        x: e.clientX - panStartRef.current.x,
        y: e.clientY - panStartRef.current.y,
      }));
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
    setDraggingNode(null);
    setDraggingMiniNode(null);
  };

  const handleWheel = (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = -e.deltaY * 0.0025;
      setViewport((prev) => ({
        ...prev,
        zoom: Math.min(1.85, Math.max(0.35, Number((prev.zoom + delta).toFixed(2)))),
      }));
    } else {
      setViewport((prev) => ({
        ...prev,
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY,
      }));
    }
  };

  // --- Node Field Updates ---
  const selectedNode = mindmap.nodes[selectedNodeId] || mindmap.nodes[mindmap.rootId];

  const updateSelectedNode = (patch) => {
    if (!selectedNode) return;
    updateMindmap((prev) => {
      const current = prev.nodes[selectedNode.id];
      const nextPatch = { ...patch };
      if (patch.themeId === 'experiment' && !current.experiment) {
        nextPatch.experiment = { hypothesis: '', variables: '', status: 'Planned' };
      }
      if (patch.themeId === 'appraisal' && !current.appraisal) {
        nextPatch.appraisal = {
          strengths: '',
          limitations: '',
          confidence: 'Moderate',
        };
      }
      const updatedNode = { ...current, ...nextPatch };
      const nextTitle =
        selectedNode.id === prev.rootId && patch.title !== undefined
          ? patch.title || 'Untitled Mindmap'
          : prev.title;
      return {
        ...prev,
        title: nextTitle,
        nodes: {
          ...prev.nodes,
          [selectedNode.id]: updatedNode,
        },
      };
    });
  };

  const handleAddThemePoint = (e) => {
    e.preventDefault();
    const trimmed = newThemePoint.trim();
    if (!trimmed || !selectedNode) return;
    updateSelectedNode({
      themePoints: [
        ...(selectedNode.themePoints || []),
        { id: generateId('tp'), text: trimmed, done: false },
      ],
    });
    setNewThemePoint('');
  };

  const toggleThemePoint = (pointId) => {
    if (!selectedNode) return;
    updateSelectedNode({
      themePoints: selectedNode.themePoints.map((pt) =>
        pt.id === pointId ? { ...pt, done: !pt.done } : pt
      ),
    });
  };

  const deleteThemePoint = (pointId) => {
    if (!selectedNode) return;
    updateSelectedNode({
      themePoints: selectedNode.themePoints.filter((pt) => pt.id !== pointId),
    });
  };

  const handleAddMiniThoughtFromInspector = (e) => {
    e.preventDefault();
    if (!selectedNode) return;
    const trimmed = newMiniThoughtText.trim();
    addMiniThoughtNode(
      selectedNode.id,
      trimmed,
      newMiniThoughtTint,
      trimmed.length === 0
    );
    setNewMiniThoughtText('');
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedNode) return;
    try {
      const dataUrl = await compressImageFile(file);
      updateSelectedNode({ image: dataUrl });
      showToast('Image embedded into mindmap', 'success');
    } catch {
      showToast('Failed to process image', 'error');
    }
    e.target.value = '';
  };

  const handleAttachImageUrl = (e) => {
    e.preventDefault();
    if (!imageUrlInput.trim() || !selectedNode) return;
    updateSelectedNode({ image: imageUrlInput.trim() });
    setImageUrlInput('');
    setShowUrlInput(false);
    showToast('Image linked to node', 'success');
  };

  const handleAddNodeComment = (e) => {
    e.preventDefault();
    const trimmed = newNodeComment.trim();
    if (!trimmed || !selectedNode) return;
    updateSelectedNode({
      comments: [
        ...(selectedNode.comments || []),
        { id: generateId('nc'), text: trimmed, createdAt: new Date().toISOString() },
      ],
    });
    setNewNodeComment('');
  };

  const handleDeleteNodeComment = (commentId) => {
    if (!selectedNode) return;
    updateSelectedNode({
      comments: selectedNode.comments.filter((c) => c.id !== commentId),
    });
  };

  const handleAddGeneralComment = (e) => {
    e.preventDefault();
    const trimmed = newGeneralComment.trim();
    if (!trimmed) return;
    updateMindmap((prev) => ({
      ...prev,
      generalComments: [
        ...(prev.generalComments || []),
        {
          id: generateId('gc'),
          author: 'Note',
          text: trimmed,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
    setNewGeneralComment('');
  };

  const handleDeleteGeneralComment = (id) => {
    updateMindmap((prev) => ({
      ...prev,
      generalComments: prev.generalComments.filter((c) => c.id !== id),
    }));
  };

  // --- Visibility Calculation (Respects Collapsed Branches) ---
  const visibleNodeIds = useMemo(() => {
    const visible = new Set();
    const checkVisible = (nodeId) => {
      const node = mindmap.nodes[nodeId];
      if (!node) return false;
      if (!node.parentId) {
        visible.add(nodeId);
        return true;
      }
      const parent = mindmap.nodes[node.parentId];
      if (!parent || parent.collapsed) return false;
      if (checkVisible(parent.id)) {
        visible.add(nodeId);
        return true;
      }
      return false;
    };
    Object.keys(mindmap.nodes).forEach(checkVisible);
    return visible;
  }, [mindmap.nodes]);

  const childCounts = useMemo(() => {
    const counts = {};
    Object.values(mindmap.nodes).forEach((n) => {
      if (n.parentId) {
        counts[n.parentId] = (counts[n.parentId] || 0) + 1;
      }
    });
    return counts;
  }, [mindmap.nodes]);

  const matchingSearchIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return new Set();
    const matches = new Set();
    Object.values(mindmap.nodes).forEach((n) => {
      const inTitle = n.title.toLowerCase().includes(q);
      const inHorizon = n.horizon?.toLowerCase().includes(q);
      const inScale = n.scale?.toLowerCase().includes(q);
      const inCitation = n.citation?.toLowerCase().includes(q);
      const inPoints = n.themePoints?.some((p) => p.text.toLowerCase().includes(q));
      const inMiniNodes = n.miniNodes?.some((m) => m.text.toLowerCase().includes(q));
      const inComments = n.comments?.some((c) => c.text.toLowerCase().includes(q));
      const inExp =
        n.experiment?.hypothesis?.toLowerCase().includes(q) ||
        n.experiment?.variables?.toLowerCase().includes(q);
      const inAppraisal =
        n.appraisal?.strengths?.toLowerCase().includes(q) ||
        n.appraisal?.limitations?.toLowerCase().includes(q);
      if (
        inTitle ||
        inHorizon ||
        inScale ||
        inCitation ||
        inPoints ||
        inMiniNodes ||
        inComments ||
        inExp ||
        inAppraisal
      )
        matches.add(n.id);
    });
    return matches;
  }, [mindmap.nodes, searchQuery]);

  // --- Render Smooth Cubic Bezier Wires, Conceptual Cross-Links & Mini-Node Tethers ---
  const renderConnections = () => {
    const treeWires = Object.values(mindmap.nodes).map((node) => {
      if (!node.parentId || !visibleNodeIds.has(node.id)) return null;
      const parent = mindmap.nodes[node.parentId];
      if (!parent) return null;

      const theme = THEMES[node.themeId] || THEMES.core;
      // Approximate card center anchors
      const startX = parent.x + 128;
      const startY = parent.y + 44;
      const endX = node.x + 128;
      const endY = node.y + 44;

      const dx = endX - startX;
      const controlOffset = Math.max(80, Math.abs(dx) * 0.48);
      const c1x = startX + (dx >= 0 ? controlOffset : -controlOffset);
      const c2x = endX - (dx >= 0 ? controlOffset : -controlOffset);

      const pathData = `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;
      const isHighlighted =
        selectedNodeId === node.id || selectedNodeId === parent.id;

      return (
        <g key={`wire-${parent.id}-${node.id}`}>
          <path
            d={pathData}
            fill="none"
            stroke={isHighlighted ? theme.border : theme.wire}
            strokeWidth={isHighlighted ? 2.6 : 1.8}
            strokeOpacity={isHighlighted ? 0.95 : 0.55}
            className="transition-colors duration-200"
          />
          <circle
            cx={endX}
            cy={endY}
            r={3.5}
            fill={theme.border}
            opacity={0.8}
          />
        </g>
      );
    });

    // Delicate dotted tethers connecting each larger node to its attached mini thought nodes
    const miniNodeTethers = Object.values(mindmap.nodes).flatMap((node) => {
      if (!visibleNodeIds.has(node.id) || node.collapsed || !node.miniNodes?.length) {
        return [];
      }
      const parentCenterX = node.x + 134;
      const parentCenterY = node.y + 48;

      return node.miniNodes.map((mini) => {
        const tint = MINI_NODE_TINTS[mini.tint] || MINI_NODE_TINTS.lavender;
        const miniCenterX = node.x + mini.offsetX + 86;
        const miniCenterY = node.y + mini.offsetY + 28;
        const ctrlX = (parentCenterX + miniCenterX) / 2;
        const ctrlY = Math.min(parentCenterY, miniCenterY) - 22;

        return (
          <g key={`tether-${mini.id}`}>
            <path
              d={`M ${parentCenterX} ${parentCenterY} Q ${ctrlX} ${ctrlY}, ${miniCenterX} ${miniCenterY}`}
              fill="none"
              stroke={tint.border}
              strokeWidth={1.5}
              strokeDasharray="3 3"
              strokeOpacity={0.75}
            />
            <circle cx={miniCenterX} cy={miniCenterY} r={3} fill={tint.dot} />
          </g>
        );
      });
    });

    const semanticCrossWires = (mindmap.crossLinks || []).map((xl) => {
      if (!visibleNodeIds.has(xl.fromId) || !visibleNodeIds.has(xl.toId)) return null;
      const fromNode = mindmap.nodes[xl.fromId];
      const toNode = mindmap.nodes[xl.toId];
      if (!fromNode || !toNode) return null;

      const relMeta =
        LINK_RELATIONS.find((r) => r.id === xl.relation) || LINK_RELATIONS[0];
      const x1 = fromNode.x + 128;
      const y1 = fromNode.y + 52;
      const x2 = toNode.x + 128;
      const y2 = toNode.y + 52;

      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2 - 48;
      const pathData = `M ${x1} ${y1} Q ${midX} ${midY}, ${x2} ${y2}`;
      const labelX = 0.25 * x1 + 0.5 * midX + 0.25 * x2;
      const labelY = 0.25 * y1 + 0.5 * midY + 0.25 * y2;

      return (
        <g key={xl.id}>
          <path
            d={pathData}
            fill="none"
            stroke={relMeta.color}
            strokeWidth={1.8}
            strokeDasharray="5 5"
            strokeOpacity={0.78}
          />
          <circle cx={x2} cy={y2} r={4} fill={relMeta.color} />
          <g transform={`translate(${labelX}, ${labelY})`}>
            <rect
              x={-34}
              y={-10}
              width={68}
              height={20}
              rx={10}
              fill="#FDFBF7"
              stroke={relMeta.color}
              strokeWidth={1.2}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill={relMeta.color}
              fontSize="9.5"
              fontWeight="600"
            >
              {relMeta.label}
            </text>
          </g>
        </g>
      );
    });

    return (
      <>
        {treeWires}
        {miniNodeTethers}
        {semanticCrossWires}
      </>
    );
  };

  return (
    <div
      className="h-screen w-screen overflow-hidden flex flex-col select-none bg-[#F4EFE6] text-[#28222B]"
      style={{
        fontFamily:
          '"New York", "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif',
      }}
    >
      {/* Hidden input for fallback file loading */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".mindmap,.json,application/json"
        onChange={handleLegacyFileUpload}
        className="hidden"
      />

      {/* Dedicated Compact Popover View when hosted inside a macOS Menu Bar Tray (?mode=menubar) */}
      {isMenuBarPopoverMode ? (
        <div className="h-full w-full p-4 bg-[#FDFBF7] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#6B4C7A] text-[#FDFBF7] flex items-center justify-center">
                  <Icon name="menuBarNode" size={13} />
                </span>
                <div>
                  <h1 className="text-xs font-bold text-[#28222B]">
                    LuminaMap Quick Capture
                  </h1>
                  <p className="text-[10px] text-[#645A69]">
                    Syncs live to open mindmap
                  </p>
                </div>
              </div>
              <a
                href={window.location.pathname}
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] font-semibold text-[#6B4C7A] hover:underline"
              >
                Open Canvas ↗
              </a>
            </div>

            <form onSubmit={handleQuickCaptureSubmit} className="space-y-2.5">
              <input
                ref={quickInputRef}
                type="text"
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="Capture a fleeting thought, paper, or assay..."
                className="w-full px-3 py-2 rounded-xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-[#6B4C7A]/25 focus:border-[#6B4C7A] text-xs font-medium text-[#28222B] outline-none"
              />

              <div className="flex flex-wrap gap-1">
                {Object.values(THEMES).map((t) => {
                  const active = quickThemeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setQuickThemeId(t.id)}
                      style={{
                        backgroundColor: active ? t.border : t.badgeBg,
                        color: active ? '#FDFBF7' : t.badgeText,
                      }}
                      className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition flex items-center gap-1"
                    >
                      <span>{t.emoji}</span>
                      <span>{t.label.split('/')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#645A69] shrink-0">Branch:</span>
                <select
                  value={quickParentId}
                  onChange={(e) => setQuickParentId(e.target.value)}
                  className="flex-1 px-2.5 py-1 rounded-lg bg-[#F2ECE2] border border-[#6B4C7A]/15 text-[11.5px] text-[#28222B] outline-none truncate"
                >
                  {Object.values(mindmap.nodes).map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.title || 'Untitled Idea'}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
                placeholder="Optional note, hypothesis, or caveat..."
                className="w-full px-3 py-1.5 rounded-xl bg-[#F5EFE6] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/25 text-[11.5px] outline-none"
              />

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#6B4C7A] hover:bg-[#563B63] text-[#FDFBF7] text-xs font-semibold shadow-xs transition"
              >
                Add Node to Map ↵
              </button>
            </form>
          </div>

          {toast && (
            <div className="text-center text-[11px] font-medium text-[#395440] bg-[#E4EFE6] py-1 rounded-lg">
              {toast.message}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* =====================================================================
              MACOS WINDOW TITLEBAR & UNIFIED TOOLBAR
             ===================================================================== */}
          <header className="h-13 px-4 bg-[#FBF8F2]/90 backdrop-blur-xl border-b border-[#6B4C7A]/12 flex items-center justify-between z-30 shrink-0">
            {/* Left: macOS Traffic Lights + File Actions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 pr-2" title="LuminaMap Studio">
                <span className="w-3 h-3 rounded-full bg-[#B85D78] border border-black/10" />
                <span className="w-3 h-3 rounded-full bg-[#C98E42] border border-black/10" />
                <span className="w-3 h-3 rounded-full bg-[#5D8267] border border-black/10" />
              </div>

              <div className="flex items-center gap-1.5 bg-[#EFE9DF] p-1 rounded-xl">
                <button
                  onClick={() => setConfirmNewOpen(true)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#4A3B52] hover:bg-[#FDFBF7] hover:shadow-xs transition flex items-center gap-1.5"
                  title="New Mindmap"
                >
                  <Icon name="filePlus" size={14} />
                  <span>New</span>
                </button>
                <button
                  onClick={handleOpenFile}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#4A3B52] hover:bg-[#FDFBF7] hover:shadow-xs transition flex items-center gap-1.5"
                  title="Open .mindmap File"
                >
                  <Icon name="folder" size={14} />
                  <span>Open</span>
                </button>
                <button
                  onClick={handleSave}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#4A3B52] bg-[#FDFBF7] shadow-xs hover:bg-[#F7F3EB] transition flex items-center gap-1.5"
                  title="Save Mindmap File (Cmd+S)"
                >
                  <Icon name="save" size={14} />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleSaveAs}
                  className="px-2 py-1 rounded-lg text-xs font-medium text-[#6F6575] hover:text-[#4A3B52] hover:bg-[#FDFBF7]/70 transition flex items-center gap-1"
                  title="Export / Save Copy"
                >
                  <Icon name="download" size={14} />
                </button>
              </div>
            </div>

            {/* Center: Document Title & Live File Sync Status */}
            <div className="flex flex-col items-center justify-center max-w-md">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-[#28222B] truncate max-w-[240px]">
                  {fileName}
                </span>
                {fileHandle ? (
                  <button
                    onClick={() => setAutoSaveToDisk((v) => !v)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1 transition ${
                      autoSaveToDisk
                        ? 'bg-[#E4EFE6] text-[#395440] border border-[#8EB096]'
                        : 'bg-[#F6EBD9] text-[#8F5E22] border border-[#C9934E]/50'
                    }`}
                    title="Toggle continuous disk syncing"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        autoSaveToDisk ? 'bg-[#4A6B53] animate-pulse' : 'bg-[#B57C36]'
                      }`}
                    />
                    {autoSaveToDisk ? 'Live File Sync' : 'Manual Save'}
                  </button>
                ) : (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                      isDirty
                        ? 'bg-[#F6E5EA] text-[#94435B] border border-[#B85D78]/35'
                        : 'bg-[#EFE9DF] text-[#5B5063]'
                    }`}
                  >
                    {isDirty ? 'Edited • Click Save' : 'Draft Cached'}
                  </span>
                )}
              </div>
            </div>

            {/* Right: Mac Menu Bar Hook, Attach Mini Thought, Brainstorm Burst, Search & Inspector */}
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  selectedNode &&
                  addMiniThoughtNode(selectedNode.id, '', 'lavender', true)
                }
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F6EBD9] hover:bg-[#EFE0C7] text-[#8F5E22] transition flex items-center gap-1.5"
                title="Attach a Mini Thought Note to the Selected Node (M)"
              >
                <Icon name="thought" size={13} />
                <span className="hidden xl:inline">+ Mini Thought</span>
              </button>

              <button
                onClick={() => setMenuBarSetupOpen(true)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#EFE7F4] hover:bg-[#E4D7EC] text-[#563B63] transition flex items-center gap-1.5"
                title="Connect to your real macOS Menu Bar (Shortcuts, Raycast, or NSStatusBar)"
              >
                <Icon name="menuBarNode" size={13} />
                <span className="hidden xl:inline">Mac Menu Bar</span>
              </button>

              <button
                onClick={() => setBrainstormOpen((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  brainstormOpen
                    ? 'bg-[#B85D78] text-[#FDFBF7] shadow-xs'
                    : 'bg-[#F6E5EA] hover:bg-[#EED5DD] text-[#94435B]'
                }`}
                title="Rapid-Fire Brainstorm Multiple Branches (B)"
              >
                <Icon name="sparkles" size={13} />
                <span className="hidden xl:inline">Brainstorm</span>
              </button>

              <div className="relative">
                <Icon
                  name="search"
                  size={13}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#6B4C7A]/55"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find concept, paper, scale..."
                  className="w-40 focus:w-52 transition-all pl-7 pr-6 py-1 text-xs bg-[#EFE9DF] focus:bg-[#FDFBF7] rounded-lg border border-transparent focus:border-[#6B4C7A]/40 outline-none placeholder:text-[#6B4C7A]/50"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7A6F80] hover:text-[#28222B]"
                  >
                    <Icon name="x" size={12} />
                  </button>
                )}
              </div>

              <button
                onClick={handleAutoLayout}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#EFE9DF] hover:bg-[#E5DDD0] text-[#4A3B52] transition flex items-center gap-1.5"
                title="Tidy & Auto-Arrange Tree"
              >
                <Icon name="layout" size={14} />
                <span className="hidden md:inline">Tidy Map</span>
              </button>

              <button
                onClick={() => setInspectorOpen((v) => !v)}
                className={`p-1.5 rounded-lg transition ${
                  inspectorOpen
                    ? 'bg-[#6B4C7A] text-[#FDFBF7]'
                    : 'bg-[#EFE9DF] text-[#4A3B52] hover:bg-[#E5DDD0]'
                }`}
                title="Toggle Inspector & Comments Sidebar"
              >
                <Icon name="sidebar" size={15} />
              </button>
            </div>
          </header>

      {/* =====================================================================
          MAIN WORKSPACE: INFINITE DOT-GRID CANVAS + INSPECTOR DRAWER
         ===================================================================== */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Infinite Mindmap Canvas */}
        <main
          ref={canvasContainerRef}
          onMouseDown={handleCanvasMouseDown}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
          onWheel={handleWheel}
          className={`flex-1 relative overflow-hidden ${
            isPanning ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            backgroundColor: '#F8F4EC',
            backgroundImage:
              'radial-gradient(circle, rgba(107, 76, 122, 0.16) 1px, transparent 1px)',
            backgroundSize: `${24 * viewport.zoom}px ${24 * viewport.zoom}px`,
            backgroundPosition: `${viewport.x}px ${viewport.y}px`,
          }}
        >
          {/* Floating Theme Filter Bar (Top-Left) */}
          <div
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute top-3.5 left-4 z-20 flex items-center gap-1 bg-[#FDFBF7]/90 backdrop-blur-xl border border-[#6B4C7A]/12 shadow-xs rounded-full p-1"
          >
            <button
              onClick={() => setThemeFilter('all')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${
                themeFilter === 'all'
                  ? 'bg-[#6B4C7A] text-[#FDFBF7]'
                  : 'text-[#4A3B52]/80 hover:bg-[#EFE9DF]'
              }`}
            >
              All ({Object.keys(mindmap.nodes).length})
            </button>
            {Object.values(THEMES).map((t) => (
              <button
                key={t.id}
                onClick={() =>
                  setThemeFilter((prev) => (prev === t.id ? 'all' : t.id))
                }
                style={{
                  backgroundColor: themeFilter === t.id ? t.border : 'transparent',
                  color: themeFilter === t.id ? '#FDFBF7' : t.badgeText,
                }}
                className="px-2 py-1 rounded-full text-[11px] font-medium hover:bg-black/[0.04] transition flex items-center gap-1"
                title={`Spotlight ${t.label}`}
              >
                <span>{t.emoji}</span>
                <span className="hidden 2xl:inline">{t.label.split('/')[0].trim()}</span>
              </button>
            ))}
          </div>

          {/* Rapid-Fire Brainstorm Popover */}
          {brainstormOpen && (
            <div
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-14 right-4 z-30 w-80 bg-[#FDFBF7]/95 backdrop-blur-2xl border border-[#B85D78]/30 shadow-xl rounded-2xl p-4"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-[#94435B] flex items-center gap-1.5">
                  <Icon name="sparkles" size={14} />
                  Rapid Brainstorm Burst
                </span>
                <button
                  onClick={() => setBrainstormOpen(false)}
                  className="text-[#7A6F80] hover:text-[#28222B]"
                >
                  <Icon name="x" size={13} />
                </button>
              </div>
              <p className="text-[11px] text-[#645A69] mb-2">
                Spawning branches under{' '}
                <strong className="text-[#563B63]">
                  {selectedNode?.title || 'Root'}
                </strong>
                . Separate ideas with new lines or commas:
              </p>
              <form onSubmit={handleBrainstormBurst} className="space-y-2">
                <textarea
                  autoFocus
                  rows={3}
                  value={brainstormInput}
                  onChange={(e) => setBrainstormInput(e.target.value)}
                  placeholder={'e.g. Gain-of-function screen,\nLive time-lapse assay,\nAlternative pathway model'}
                  className="w-full px-3 py-2 rounded-xl bg-[#F6F1EA] border border-[#B85D78]/35 focus:border-[#94435B] text-xs outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-xl bg-[#B85D78] hover:bg-[#94435B] text-[#FDFBF7] text-xs font-semibold transition"
                >
                  Spawn Branches
                </button>
              </form>
            </div>
          )}

          {/* Transformed World Layer */}
          <div
            style={{
              transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
              transformOrigin: '0 0',
            }}
            className="absolute top-0 left-0 w-0 h-0"
          >
            {/* SVG Connection Wires & Mini-Node Tether Layer */}
            <svg className="overflow-visible pointer-events-none absolute top-0 left-0">
              {renderConnections()}
            </svg>

            {/* Attached Mini Thought Nodes (Draggable Satellite Thought Bubbles) */}
            {Object.values(mindmap.nodes).flatMap((parentNode) => {
              if (
                !visibleNodeIds.has(parentNode.id) ||
                parentNode.collapsed ||
                !parentNode.miniNodes?.length
              ) {
                return [];
              }

              const isDimmedByFilter =
                themeFilter !== 'all' &&
                parentNode.themeId !== themeFilter &&
                parentNode.id !== mindmap.rootId;

              return parentNode.miniNodes.map((mini) => {
                const tint =
                  MINI_NODE_TINTS[mini.tint] || MINI_NODE_TINTS.lavender;
                const isEditingMini = editingMiniNodeId === mini.id;
                const absX = parentNode.x + mini.offsetX;
                const absY = parentNode.y + mini.offsetY;

                return (
                  <div
                    key={mini.id}
                    data-mini-node="true"
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      setSelectedNodeId(parentNode.id);
                      if (isEditingMini) return;
                      setDraggingMiniNode({
                        parentId: parentNode.id,
                        miniId: mini.id,
                      });
                      miniDragOffsetRef.current = {
                        x: (e.clientX - viewport.x) / viewport.zoom - absX,
                        y: (e.clientY - viewport.y) / viewport.zoom - absY,
                      };
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      setSelectedNodeId(parentNode.id);
                      setEditingMiniNodeId(mini.id);
                    }}
                    style={{
                      transform: `translate(${absX}px, ${absY}px)`,
                      backgroundColor: tint.bg,
                      borderColor: tint.border,
                      color: tint.text,
                    }}
                    className={`group/mini absolute w-[176px] rounded-xl border px-2.5 py-2 shadow-[0_6px_18px_-6px_rgba(40,34,43,0.18)] hover:shadow-[0_10px_22px_-6px_rgba(40,34,43,0.26)] transition-shadow cursor-grab active:cursor-grabbing z-10 ${
                      isDimmedByFilter ? 'opacity-30' : 'opacity-100'
                    }`}
                  >
                    {/* Mini Thought Header: Tint Swatches & Delete */}
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[9.5px] font-bold uppercase tracking-wider opacity-70 flex items-center gap-1">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: tint.dot }}
                        />
                        Thought
                      </span>

                      <div className="opacity-0 group-hover/mini:opacity-100 focus-within:opacity-100 transition-opacity flex items-center gap-1">
                        {Object.values(MINI_NODE_TINTS).map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateMiniThoughtNode(parentNode.id, mini.id, {
                                tint: sw.id,
                              });
                            }}
                            style={{ backgroundColor: sw.dot }}
                            className={`w-2.5 h-2.5 rounded-full border border-white/80 ${
                              mini.tint === sw.id ? 'scale-125 ring-1 ring-black/25' : ''
                            }`}
                            title={`Tint: ${sw.label}`}
                          />
                        ))}
                        <button
                          type="button"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteMiniThoughtNode(parentNode.id, mini.id);
                          }}
                          className="ml-0.5 opacity-60 hover:opacity-100"
                          title="Remove Mini Thought"
                        >
                          <Icon name="x" size={10} />
                        </button>
                      </div>
                    </div>

                    {/* Mini Thought Body (Click or Double-Click to Edit Inline) */}
                    {isEditingMini ? (
                      <textarea
                        autoFocus
                        rows={3}
                        value={mini.text}
                        placeholder="Jot a quick thought..."
                        onMouseDown={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          updateMiniThoughtNode(parentNode.id, mini.id, {
                            text: e.target.value,
                          })
                        }
                        onBlur={() => setEditingMiniNodeId(null)}
                        onKeyDown={(e) => {
                          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                            e.stopPropagation();
                            setEditingMiniNodeId(null);
                          } else if (e.key === 'Escape') {
                            e.stopPropagation();
                            setEditingMiniNodeId(null);
                          }
                        }}
                        className="w-full text-[11px] leading-snug bg-white/75 rounded-lg p-1.5 border border-black/15 outline-none resize-none"
                      />
                    ) : (
                      <p
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedNodeId(parentNode.id);
                          setEditingMiniNodeId(mini.id);
                        }}
                        className="text-[11px] leading-snug break-words whitespace-pre-wrap cursor-text"
                      >
                        {mini.text || (
                          <span className="italic opacity-60">
                            Click to write thought...
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                );
              });
            })}

            {/* Mindmap Node Cards */}
            {Object.values(mindmap.nodes).map((node) => {
              if (!visibleNodeIds.has(node.id)) return null;
              const theme = THEMES[node.themeId] || THEMES.core;
              const isSelected = selectedNodeId === node.id;
              const isMultiSelected = multiSelectedIds.includes(node.id);
              const isLinkSource = linkingFromId === node.id;
              const isRoot = node.id === mindmap.rootId;
              const isSearchMatch = matchingSearchIds.has(node.id);
              const isDimmedByFilter =
                themeFilter !== 'all' && node.themeId !== themeFilter && !isRoot;
              const childrenCount = childCounts[node.id] || 0;
              const miniCount = node.miniNodes?.length || 0;

              return (
                <div
                  key={node.id}
                  data-node-card="true"
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    if (linkingFromId) {
                      if (linkingFromId !== node.id) {
                        createCrossLink(linkingFromId, node.id);
                      }
                      setLinkingFromId(null);
                      return;
                    }
                    if (e.shiftKey) {
                      setMultiSelectedIds((prev) => {
                        const base = prev.length > 0 ? prev : [selectedNodeId];
                        return base.includes(node.id)
                          ? base.filter((id) => id !== node.id)
                          : [...base, node.id];
                      });
                      setSelectedNodeId(node.id);
                      return;
                    }
                    setMultiSelectedIds([]);
                    setSelectedNodeId(node.id);
                    setDraggingNode(node.id);
                    dragOffsetRef.current = {
                      x: (e.clientX - viewport.x) / viewport.zoom - node.x,
                      y: (e.clientY - viewport.y) / viewport.zoom - node.y,
                    };
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setSelectedNodeId(node.id);
                    setEditingNodeId(node.id);
                  }}
                  style={{
                    transform: `translate(${node.x}px, ${node.y}px)`,
                    backgroundColor: theme.bg,
                    borderColor: isSelected ? theme.border : 'rgba(107,76,122,0.16)',
                  }}
                  className={`group absolute w-[268px] rounded-2xl border transition-all duration-150 cursor-pointer ${
                    isRoot ? 'ring-2 ring-[#6B4C7A]/15' : ''
                  } ${
                    isSelected
                      ? 'shadow-[0_14px_34px_-8px_rgba(86,59,99,0.22)] border-2'
                      : 'shadow-[0_4px_16px_-4px_rgba(86,59,99,0.09)] hover:shadow-[0_10px_24px_-6px_rgba(86,59,99,0.15)]'
                  } ${isMultiSelected ? 'ring-4 ring-[#B85D78]/60' : ''} ${
                    isLinkSource ? 'ring-4 ring-[#4A6B53] animate-pulse' : ''
                  } ${isSearchMatch ? 'ring-4 ring-[#B57C36]/55' : ''} ${
                    isDimmedByFilter ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  {/* Top Theme Badge & Long-Term Horizon Row */}
                  <div className="px-3.5 pt-3 pb-1.5 flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1 min-w-0">
                      <span
                        style={{
                          backgroundColor: theme.badgeBg,
                          color: theme.badgeText,
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-tight shrink-0"
                      >
                        <span>{theme.emoji}</span>
                        <span>{theme.label}</span>
                      </span>
                      {node.horizon && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#6B4C7A]/[0.08] text-[#563B63] text-[10px] font-medium truncate">
                          {node.horizon}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {miniCount > 0 && (
                        <span
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#F6EBD9] text-[#8F5E22] text-[10px] font-semibold"
                          title={`${miniCount} attached mini thought(s)`}
                        >
                          <Icon name="thought" size={10} />
                          <span>{miniCount}</span>
                        </span>
                      )}
                      {node.comments?.length > 0 && (
                        <span
                          className="inline-flex items-center gap-0.5 text-[11px] text-[#645A69]"
                          title={`${node.comments.length} comment(s)`}
                        >
                          <Icon name="message" size={11} />
                          <span>{node.comments.length}</span>
                        </span>
                      )}
                      {childrenCount > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateMindmap((prev) => ({
                              ...prev,
                              nodes: {
                                ...prev.nodes,
                                [node.id]: {
                                  ...prev.nodes[node.id],
                                  collapsed: !node.collapsed,
                                },
                              },
                            }));
                          }}
                          className="px-1.5 py-0.5 rounded-full bg-[#6B4C7A]/[0.08] hover:bg-[#6B4C7A]/18 text-[10px] font-semibold text-[#4A3B52]"
                          title={
                            node.collapsed
                              ? `Expand ${childrenCount} hidden nodes`
                              : 'Collapse branch'
                          }
                        >
                          {node.collapsed ? `+${childrenCount}` : '−'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Embedded Image Preview (if present) */}
                  {node.image && (
                    <div className="px-3.5 pt-1 pb-1.5">
                      <div className="relative rounded-xl overflow-hidden border border-black/10 bg-[#EFE9DF] aspect-video group/img">
                        <img
                          src={node.image}
                          alt={node.title}
                          className="w-full h-full object-cover"
                          draggable={false}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxImage({
                              src: node.image,
                              title: node.title,
                            });
                          }}
                          className="opacity-0 group-hover/img:opacity-100 transition absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md bg-black/65 text-[#FDFBF7] text-[10px] font-medium backdrop-blur-xs"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Node Title (Inline Editable on Double-Click) */}
                  <div className="px-3.5 pb-2.5">
                    {editingNodeId === node.id ? (
                      <input
                        autoFocus
                        type="text"
                        value={node.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateMindmap((prev) => ({
                            ...prev,
                            title:
                              node.id === prev.rootId
                                ? val || 'Untitled Mindmap'
                                : prev.title,
                            nodes: {
                              ...prev.nodes,
                              [node.id]: { ...prev.nodes[node.id], title: val },
                            },
                          }));
                        }}
                        onBlur={() => setEditingNodeId(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === 'Escape') {
                            e.stopPropagation();
                            setEditingNodeId(null);
                          }
                        }}
                        className="w-full text-[15px] font-semibold text-[#28222B] bg-[#FDFBF7] px-1.5 py-0.5 rounded-md border border-[#6B4C7A]/30 outline-none"
                      />
                    ) : (
                      <h3
                        className={`leading-snug text-[#28222B] break-words ${
                          isRoot ? 'text-[16px] font-bold' : 'text-[14.5px] font-semibold'
                        }`}
                      >
                        {node.title || 'Untitled Idea'}
                      </h3>
                    )}

                    {/* Scale / Level of Analysis & Citation Metadata Pills */}
                    {(node.scale || node.citation) && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1">
                        {node.scale && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#4A6B53]/12 text-[#395440] text-[10px] font-medium">
                            {node.scale}
                          </span>
                        )}
                        {node.citation && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#B85D78]/14 text-[#94435B] text-[10px] font-medium truncate max-w-[160px]">
                            📖 {node.citation}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Compact Theme Points List on Card */}
                    {node.themePoints?.length > 0 && (
                      <ul className="mt-2 pt-2 border-t border-black/[0.06] space-y-1">
                        {node.themePoints.slice(0, 4).map((pt) => (
                          <li
                            key={pt.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              updateMindmap((prev) => ({
                                ...prev,
                                nodes: {
                                  ...prev.nodes,
                                  [node.id]: {
                                    ...prev.nodes[node.id],
                                    themePoints: prev.nodes[node.id].themePoints.map(
                                      (item) =>
                                        item.id === pt.id
                                          ? { ...item, done: !item.done }
                                          : item
                                    ),
                                  },
                                },
                              }));
                            }}
                            className="flex items-start gap-1.5 text-[11.5px] text-[#3F3645] hover:text-[#28222B]"
                          >
                            <span
                              style={{
                                borderColor: pt.done ? theme.border : '#C2B9C7',
                                backgroundColor: pt.done ? theme.border : 'transparent',
                              }}
                              className="mt-0.5 w-3 h-3 rounded-[4px] border flex items-center justify-center shrink-0 text-[#FDFBF7]"
                            >
                              {pt.done && <Icon name="check" size={9} />}
                            </span>
                            <span
                              className={`leading-tight ${
                                pt.done ? 'line-through text-[#8B8191]' : ''
                              }`}
                            >
                              {pt.text}
                            </span>
                          </li>
                        ))}
                        {node.themePoints.length > 4 && (
                          <li className="text-[10.5px] text-[#8B8191] pl-4">
                            +{node.themePoints.length - 4} more points...
                          </li>
                        )}
                      </ul>
                    )}

                    {/* Compact Experiment / Appraisal Pill Summary on Card */}
                    {node.experiment && (
                      <div className="mt-2 px-2 py-1.5 rounded-xl bg-[#4A6B53]/[0.10] border border-[#4A6B53]/30 text-[11px]">
                        <div className="flex items-center justify-between font-semibold text-[#395440]">
                          <span>Protocol</span>
                          <span className="px-1.5 py-0.2 rounded-full bg-[#FDFBF7] text-[#395440] text-[9.5px]">
                            {node.experiment.status}
                          </span>
                        </div>
                        {node.experiment.hypothesis && (
                          <p className="text-[#395440]/90 line-clamp-2 mt-0.5 leading-snug">
                            H1: {node.experiment.hypothesis}
                          </p>
                        )}
                      </div>
                    )}

                    {node.appraisal && (
                      <div className="mt-2 px-2 py-1.5 rounded-xl bg-[#B57C36]/[0.10] border border-[#B57C36]/30 text-[11px]">
                        <div className="flex items-center justify-between font-semibold text-[#8F5E22]">
                          <span>Appraisal</span>
                          <span className="px-1.5 py-0.2 rounded-full bg-[#FDFBF7] text-[#8F5E22] text-[9.5px]">
                            {node.appraisal.confidence}
                          </span>
                        </div>
                        {node.appraisal.limitations && (
                          <p className="text-[#8F5E22]/90 line-clamp-2 mt-0.5 leading-snug">
                            Caveat: {node.appraisal.limitations}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quick-Add Child, Attach Mini Thought & Cross-Link Floating Buttons */}
                  <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all duration-150 absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addChildNode(node.id);
                      }}
                      style={{ backgroundColor: theme.border }}
                      className="w-6 h-6 rounded-full text-[#FDFBF7] shadow-md flex items-center justify-center hover:scale-110"
                      title="Add Child Branch (Tab)"
                    >
                      <Icon name="plus" size={13} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addMiniThoughtNode(node.id, '', 'lavender', true);
                      }}
                      className="w-6 h-6 rounded-full bg-[#FBF3E6] border border-[#C9934E] text-[#8F5E22] shadow-md flex items-center justify-center hover:scale-110"
                      title="Attach Mini Thought Node (M)"
                    >
                      <Icon name="thought" size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLinkingFromId(node.id);
                      }}
                      className="w-6 h-6 rounded-full bg-[#FDFBF7] border border-[#6B4C7A]/20 text-[#28222B] shadow-md flex items-center justify-center hover:scale-110"
                      title="Link to Another Idea (L)"
                    >
                      <Icon name="link" size={11} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating Cross-Link or Multi-Select Meld Action Bar */}
          {(linkingFromId || multiSelectedIds.length >= 2) && (
            <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 bg-[#FDFBF7]/95 backdrop-blur-xl border border-[#6B4C7A]/20 shadow-lg rounded-full px-4 py-2 flex items-center gap-3 text-xs">
              {linkingFromId ? (
                <>
                  <span className="font-semibold text-[#563B63] flex items-center gap-1.5">
                    <Icon name="link" size={13} />
                    Click target node to link as:
                  </span>
                  <div className="flex items-center gap-1">
                    {LINK_RELATIONS.map((rel) => (
                      <button
                        key={rel.id}
                        onClick={() => setPendingRelation(rel.id)}
                        style={{
                          borderColor:
                            pendingRelation === rel.id ? rel.color : 'transparent',
                          color: rel.color,
                        }}
                        className={`px-2 py-0.5 rounded-full border text-[11px] font-semibold ${
                          pendingRelation === rel.id ? 'bg-[#EFE9DF]' : ''
                        }`}
                      >
                        {rel.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setLinkingFromId(null)}
                    className="text-[#7A6F80] hover:text-[#28222B] ml-1"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span className="font-semibold text-[#94435B]">
                    {multiSelectedIds.length} ideas selected
                  </span>
                  <button
                    onClick={() => handleMeldIdeas(multiSelectedIds)}
                    className="px-3 py-1 rounded-full bg-[#B85D78] text-[#FDFBF7] font-semibold hover:bg-[#94435B] transition flex items-center gap-1.5"
                  >
                    <Icon name="merge" size={13} />
                    <span>Meld into Synthesis Node</span>
                  </button>
                  <button
                    onClick={() => setMultiSelectedIds([])}
                    className="text-[#7A6F80] hover:text-[#28222B]"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          )}

          {/* Floating Bottom-Left Zoom & Shortcuts Pill */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 z-20">
            <div className="bg-[#FDFBF7]/90 backdrop-blur-xl border border-[#6B4C7A]/12 shadow-sm rounded-full px-2 py-1 flex items-center gap-1 text-xs font-medium text-[#4A3B52]">
              <button
                onClick={() =>
                  setViewport((v) => ({
                    ...v,
                    zoom: Math.max(0.35, Number((v.zoom - 0.12).toFixed(2))),
                  }))
                }
                className="w-6 h-6 rounded-full hover:bg-[#EFE9DF] flex items-center justify-center"
                title="Zoom Out"
              >
                −
              </button>
              <span className="w-11 text-center tabular-nums text-[11px]">
                {Math.round(viewport.zoom * 100)}%
              </span>
              <button
                onClick={() =>
                  setViewport((v) => ({
                    ...v,
                    zoom: Math.min(1.85, Number((v.zoom + 0.12).toFixed(2))),
                  }))
                }
                className="w-6 h-6 rounded-full hover:bg-[#EFE9DF] flex items-center justify-center"
                title="Zoom In"
              >
                +
              </button>
              <div className="w-px h-3.5 bg-[#6B4C7A]/15 mx-0.5" />
              <button
                onClick={centerOnRoot}
                className="p-1.5 rounded-full hover:bg-[#EFE9DF] text-[#4A3B52]"
                title="Center on Root Node"
              >
                <Icon name="center" size={14} />
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-2 bg-[#FDFBF7]/85 backdrop-blur-md border border-[#6B4C7A]/12 rounded-full px-3 py-1 text-[11px] text-[#5B5063]">
              <span>
                <kbd className="font-semibold text-[#8F5E22]">M</kbd> Mini Thought
              </span>
              <span>•</span>
              <span>
                <kbd className="font-semibold text-[#563B63]">Tab</kbd> Branch
              </span>
              <span>•</span>
              <span>
                <kbd className="font-semibold text-[#94435B]">B</kbd> Brainstorm
              </span>
              <span>•</span>
              <span>
                <kbd className="font-semibold text-[#4A6B53]">L</kbd> Link Idea
              </span>
            </div>
          </div>

          {/* Floating General Comments Quick Pill on Canvas */}
          <button
            onClick={() => {
              setRightTab('general');
              setInspectorOpen(true);
            }}
            className="absolute bottom-4 right-4 bg-[#FDFBF7]/92 hover:bg-[#FDFBF7] backdrop-blur-xl border border-[#6B4C7A]/15 shadow-sm rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs font-medium text-[#4A3B52] transition z-20"
          >
            <Icon name="message" size={14} className="text-[#B85D78]" />
            <span>General Comments</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#EFE7F4] text-[#563B63] text-[11px] font-semibold">
              {mindmap.generalComments?.length || 0}
            </span>
          </button>
        </main>

        {/* ===================================================================
            RIGHT MACOS INSPECTOR & GENERAL COMMENTS SIDEBAR
           =================================================================== */}
        {inspectorOpen && (
          <aside className="w-[340px] bg-[#FBF8F2]/95 backdrop-blur-2xl border-l border-[#6B4C7A]/12 flex flex-col shrink-0 z-20">
            {/* Segmented Control Switcher (macOS style) */}
            <div className="p-3 border-b border-[#6B4C7A]/10">
              <div className="grid grid-cols-2 p-0.5 bg-[#EFE9DF] rounded-xl text-xs font-medium">
                <button
                  onClick={() => setRightTab('node')}
                  className={`py-1.5 rounded-[10px] transition ${
                    rightTab === 'node'
                      ? 'bg-[#FDFBF7] text-[#28222B] shadow-xs font-semibold'
                      : 'text-[#645A69] hover:text-[#28222B]'
                  }`}
                >
                  Selected Node
                </button>
                <button
                  onClick={() => setRightTab('general')}
                  className={`py-1.5 rounded-[10px] transition flex items-center justify-center gap-1.5 ${
                    rightTab === 'general'
                      ? 'bg-[#FDFBF7] text-[#28222B] shadow-xs font-semibold'
                      : 'text-[#645A69] hover:text-[#28222B]'
                  }`}
                >
                  <span>General Notes</span>
                  {mindmap.generalComments?.length > 0 && (
                    <span className="px-1.5 rounded-full bg-[#EFE7F4] text-[#563B63] text-[10px]">
                      {mindmap.generalComments.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* TAB 1: SELECTED NODE INSPECTOR */}
            {rightTab === 'node' && selectedNode && (
              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                {/* Node Title & Quick Branch Actions */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80]">
                      Node Title
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => addChildNode(selectedNode.id)}
                        className="px-2 py-0.5 rounded-md bg-[#EFE9DF] hover:bg-[#E5DDD0] text-[11px] font-medium text-[#28222B] flex items-center gap-1"
                      >
                        <Icon name="plus" size={11} />
                        <span>Branch</span>
                      </button>
                      {selectedNode.id !== mindmap.rootId && (
                        <button
                          onClick={() => deleteNodeSubtree(selectedNode.id)}
                          className="p-1 rounded-md text-[#7A6F80] hover:text-[#94435B] hover:bg-[#F6E5EA] transition"
                          title="Delete Branch"
                        >
                          <Icon name="trash" size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={selectedNode.title}
                    onChange={(e) => updateSelectedNode({ title: e.target.value })}
                    placeholder="Enter theme or idea title..."
                    className="w-full px-3 py-2 rounded-xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/40 text-sm font-medium outline-none transition"
                  />
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <div>
                      <span className="block text-[10px] text-[#563B63]/80 font-semibold mb-0.5">
                        Timeline / Horizon
                      </span>
                      <input
                        type="text"
                        value={selectedNode.horizon || ''}
                        onChange={(e) => updateSelectedNode({ horizon: e.target.value })}
                        placeholder="e.g. Q3, Year 2..."
                        className="w-full px-2.5 py-1 rounded-lg bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/40 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#395440]/85 font-semibold mb-0.5">
                        Scale / Level
                      </span>
                      <select
                        value={selectedNode.scale || ''}
                        onChange={(e) => updateSelectedNode({ scale: e.target.value })}
                        className="w-full px-2 py-1 rounded-lg bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#4A6B53]/40 text-xs outline-none text-[#28222B]"
                      >
                        <option value="">Any Scale</option>
                        {ANALYSIS_SCALES.map((sc) => (
                          <option key={sc} value={sc}>
                            {sc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="block text-[10px] text-[#94435B]/85 font-semibold mb-0.5">
                      Key Literature / Reference
                    </span>
                    <input
                      type="text"
                      value={selectedNode.citation || ''}
                      onChange={(e) => updateSelectedNode({ citation: e.target.value })}
                      placeholder="e.g. Author et al. (2024) or DOI..."
                      className="w-full px-2.5 py-1 rounded-lg bg-[#F7F1EE] focus:bg-[#FDFBF7] border border-transparent focus:border-[#B85D78]/40 text-xs outline-none"
                    />
                  </div>
                </div>

                {/* Attached Mini Thought Nodes Section */}
                <div className="p-3 rounded-2xl bg-[#FBF3E6]/75 border border-[#C9934E]/30 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F5E22] flex items-center gap-1">
                      <Icon name="thought" size={13} />
                      <span>
                        Attached Mini Thoughts ({selectedNode.miniNodes?.length || 0})
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addMiniThoughtNode(
                          selectedNode.id,
                          '',
                          newMiniThoughtTint,
                          true
                        )
                      }
                      className="px-2 py-0.5 rounded-lg bg-[#FDFBF7] border border-[#C9934E]/40 text-[11px] font-semibold text-[#8F5E22] hover:bg-[#F6EBD9]"
                    >
                      + Spawn on Canvas
                    </button>
                  </div>

                  <form
                    onSubmit={handleAddMiniThoughtFromInspector}
                    className="space-y-1.5"
                  >
                    <input
                      type="text"
                      value={newMiniThoughtText}
                      onChange={(e) => setNewMiniThoughtText(e.target.value)}
                      placeholder="Write a thought to tether around this node..."
                      className="w-full px-2.5 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#C9934E]/35 focus:border-[#8F5E22] text-xs outline-none"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {Object.values(MINI_NODE_TINTS).map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => setNewMiniThoughtTint(sw.id)}
                            style={{ backgroundColor: sw.dot }}
                            className={`w-4 h-4 rounded-full transition ${
                              newMiniThoughtTint === sw.id
                                ? 'ring-2 ring-offset-1 ring-[#28222B]/40 scale-110'
                                : 'opacity-70 hover:opacity-100'
                            }`}
                            title={sw.label}
                          />
                        ))}
                      </div>
                      <button
                        type="submit"
                        className="px-2.5 py-1 rounded-lg bg-[#B57C36] hover:bg-[#8F5E22] text-[#FDFBF7] text-[11px] font-semibold transition"
                      >
                        Attach Thought
                      </button>
                    </div>
                  </form>

                  {selectedNode.miniNodes?.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {selectedNode.miniNodes.map((mini) => {
                        const tint =
                          MINI_NODE_TINTS[mini.tint] || MINI_NODE_TINTS.lavender;
                        return (
                          <div
                            key={mini.id}
                            style={{
                              backgroundColor: tint.bg,
                              borderColor: tint.border,
                              color: tint.text,
                            }}
                            className="flex items-start justify-between gap-2 px-2.5 py-1.5 rounded-xl border text-xs"
                          >
                            <button
                              type="button"
                              onClick={() => setEditingMiniNodeId(mini.id)}
                              className="text-left flex-1 leading-snug break-words"
                              title="Click to edit on canvas"
                            >
                              {mini.text || (
                                <span className="italic opacity-65">
                                  Empty thought...
                                </span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                deleteMiniThoughtNode(selectedNode.id, mini.id)
                              }
                              className="opacity-60 hover:opacity-100 p-0.5 shrink-0"
                            >
                              <Icon name="x" size={11} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Theme Selector Pills */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80] mb-2">
                    Theme Category
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {Object.values(THEMES).map((t) => {
                      const active = selectedNode.themeId === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => updateSelectedNode({ themeId: t.id })}
                          style={{
                            backgroundColor: active ? t.badgeBg : '#F2ECE2',
                            borderColor: active ? t.border : 'transparent',
                            color: active ? t.badgeText : '#4A3B52',
                          }}
                          className="px-2.5 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition text-left"
                        >
                          <span>{t.emoji}</span>
                          <span className="truncate">{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Linked Trains of Thought & Quick Meld */}
                <div className="p-3 rounded-2xl bg-[#F5EFE6] border border-[#6B4C7A]/12 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#563B63]">
                      Linked Ideas & Synthesis
                    </span>
                    <button
                      onClick={() => setLinkingFromId(selectedNode.id)}
                      className="px-2 py-0.5 rounded-lg bg-[#FDFBF7] border border-[#6B4C7A]/20 text-[11px] font-semibold text-[#563B63] hover:bg-[#EFE7F4] flex items-center gap-1"
                    >
                      <Icon name="link" size={11} />
                      <span>Link Node</span>
                    </button>
                  </div>

                  {(() => {
                    const nodeLinks = (mindmap.crossLinks || []).filter(
                      (xl) =>
                        xl.fromId === selectedNode.id || xl.toId === selectedNode.id
                    );
                    if (nodeLinks.length === 0) {
                      return (
                        <p className="text-[11px] text-[#7A6F80]">
                          Connect this node to distant branches or Shift+Click multiple nodes on the canvas to meld them.
                        </p>
                      );
                    }
                    return (
                      <div className="space-y-1.5">
                        {nodeLinks.map((xl) => {
                          const isOutgoing = xl.fromId === selectedNode.id;
                          const otherId = isOutgoing ? xl.toId : xl.fromId;
                          const otherNode = mindmap.nodes[otherId];
                          const relMeta =
                            LINK_RELATIONS.find((r) => r.id === xl.relation) ||
                            LINK_RELATIONS[0];
                          if (!otherNode) return null;
                          return (
                            <div
                              key={xl.id}
                              className="flex items-center justify-between gap-1.5 px-2 py-1 rounded-xl bg-[#FDFBF7] border border-[#6B4C7A]/10 text-xs"
                            >
                              <button
                                onClick={() => setSelectedNodeId(otherId)}
                                className="flex items-center gap-1.5 truncate text-left flex-1"
                              >
                                <span
                                  style={{ color: relMeta.color }}
                                  className="text-[10px] font-bold uppercase shrink-0"
                                >
                                  {isOutgoing ? `→ ${relMeta.label}` : `← ${relMeta.label}`}
                                </span>
                                <span className="truncate font-medium text-[#28222B]">
                                  {otherNode.title}
                                </span>
                              </button>
                              <button
                                onClick={() =>
                                  handleMeldIdeas([selectedNode.id, otherId])
                                }
                                className="px-1.5 py-0.5 rounded-md bg-[#F6E5EA] text-[#94435B] text-[10px] font-semibold hover:bg-[#EED5DD] shrink-0"
                                title="Meld these two ideas together"
                              >
                                Meld
                              </button>
                              <button
                                onClick={() => removeCrossLink(xl.id)}
                                className="text-[#7A6F80] hover:text-[#94435B] p-0.5"
                              >
                                <Icon name="x" size={11} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                {/* Experiment Planning Block */}
                <div className="p-3 rounded-2xl bg-[#4A6B53]/[0.08] border border-[#4A6B53]/25 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#395440] flex items-center gap-1">
                      <span>🧪</span> Experiment Design
                    </span>
                    {!selectedNode.experiment ? (
                      <button
                        onClick={() =>
                          updateSelectedNode({
                            experiment: {
                              hypothesis: '',
                              variables: '',
                              status: 'Planned',
                            },
                          })
                        }
                        className="text-[11px] font-semibold text-[#395440] hover:underline"
                      >
                        + Add Protocol
                      </button>
                    ) : (
                      <button
                        onClick={() => updateSelectedNode({ experiment: null })}
                        className="text-[10.5px] text-[#7A6F80] hover:text-[#94435B]"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {selectedNode.experiment && (
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {EXPERIMENT_STATUSES.map((st) => (
                          <button
                            key={st}
                            onClick={() =>
                              updateSelectedNode({
                                experiment: {
                                  ...selectedNode.experiment,
                                  status: st,
                                },
                              })
                            }
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition ${
                              selectedNode.experiment.status === st
                                ? 'bg-[#4A6B53] text-[#FDFBF7]'
                                : 'bg-[#FDFBF7] text-[#395440] border border-[#8EB096]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={selectedNode.experiment.hypothesis}
                        onChange={(e) =>
                          updateSelectedNode({
                            experiment: {
                              ...selectedNode.experiment,
                              hypothesis: e.target.value,
                            },
                          })
                        }
                        placeholder="Testable hypothesis (H1)..."
                        className="w-full px-2.5 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#8EB096]/60 text-xs outline-none resize-none"
                      />
                      <input
                        type="text"
                        value={selectedNode.experiment.variables}
                        onChange={(e) =>
                          updateSelectedNode({
                            experiment: {
                              ...selectedNode.experiment,
                              variables: e.target.value,
                            },
                          })
                        }
                        placeholder="Perturbation / Controls / Readout..."
                        className="w-full px-2.5 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#8EB096]/60 text-xs outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Critical Appraisal Block */}
                <div className="p-3 rounded-2xl bg-[#B57C36]/[0.08] border border-[#B57C36]/25 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F5E22] flex items-center gap-1">
                      <span>⚖️</span> Critical Appraisal
                    </span>
                    {!selectedNode.appraisal ? (
                      <button
                        onClick={() =>
                          updateSelectedNode({
                            appraisal: {
                              strengths: '',
                              limitations: '',
                              confidence: 'Moderate',
                            },
                          })
                        }
                        className="text-[11px] font-semibold text-[#8F5E22] hover:underline"
                      >
                        + Add Appraisal
                      </button>
                    ) : (
                      <button
                        onClick={() => updateSelectedNode({ appraisal: null })}
                        className="text-[10.5px] text-[#7A6F80] hover:text-[#94435B]"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {selectedNode.appraisal && (
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {CONFIDENCE_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() =>
                              updateSelectedNode({
                                appraisal: {
                                  ...selectedNode.appraisal,
                                  confidence: lvl,
                                },
                              })
                            }
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition ${
                              selectedNode.appraisal.confidence === lvl
                                ? 'bg-[#B57C36] text-[#FDFBF7]'
                                : 'bg-[#FDFBF7] text-[#8F5E22] border border-[#C9934E]/50'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={2}
                        value={selectedNode.appraisal.strengths}
                        onChange={(e) =>
                          updateSelectedNode({
                            appraisal: {
                              ...selectedNode.appraisal,
                              strengths: e.target.value,
                            },
                          })
                        }
                        placeholder="Methodological strengths & supporting evidence..."
                        className="w-full px-2.5 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#C9934E]/45 text-xs outline-none resize-none"
                      />
                      <textarea
                        rows={2}
                        value={selectedNode.appraisal.limitations}
                        onChange={(e) =>
                          updateSelectedNode({
                            appraisal: {
                              ...selectedNode.appraisal,
                              limitations: e.target.value,
                            },
                          })
                        }
                        placeholder="Limitations, confounds & counterarguments..."
                        className="w-full px-2.5 py-1.5 rounded-xl bg-[#FDFBF7] border border-[#C9934E]/45 text-xs outline-none resize-none"
                      />
                    </div>
                  )}
                </div>

                {/* Theme Points Section */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80]">
                      Theme Points ({selectedNode.themePoints?.length || 0})
                    </label>
                    <Icon name="sparkles" size={13} className="text-[#7A6F80]" />
                  </div>

                  <form onSubmit={handleAddThemePoint} className="flex gap-1.5 mb-2.5">
                    <input
                      type="text"
                      value={newThemePoint}
                      onChange={(e) => setNewThemePoint(e.target.value)}
                      placeholder="Add a key theme point..."
                      className="flex-1 px-3 py-1.5 rounded-xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/30 text-xs outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-[#6B4C7A] text-[#FDFBF7] text-xs font-medium hover:bg-[#563B63] transition"
                    >
                      Add
                    </button>
                  </form>

                  <div className="space-y-1.5">
                    {selectedNode.themePoints?.map((pt) => (
                      <div
                        key={pt.id}
                        className="group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EFE9DF] transition"
                      >
                        <button
                          type="button"
                          onClick={() => toggleThemePoint(pt.id)}
                          className="flex items-center gap-2 text-left flex-1 min-w-0"
                        >
                          <span
                            className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition ${
                              pt.done
                                ? 'bg-[#4A6B53] border-[#4A6B53] text-[#FDFBF7]'
                                : 'border-[#C2B9C7] bg-[#FDFBF7]'
                            }`}
                          >
                            {pt.done && <Icon name="check" size={10} />}
                          </span>
                          <span
                            className={`text-xs truncate ${
                              pt.done ? 'line-through text-[#8B8191]' : 'text-[#28222B]'
                            }`}
                          >
                            {pt.text}
                          </span>
                        </button>
                        <button
                          onClick={() => deleteThemePoint(pt.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#7A6F80] hover:text-[#94435B] p-0.5"
                        >
                          <Icon name="x" size={12} />
                        </button>
                      </div>
                    ))}
                    {(!selectedNode.themePoints ||
                      selectedNode.themePoints.length === 0) && (
                      <p className="text-[11.5px] text-[#7A6F80] italic py-1">
                        Break down this theme into actionable or conceptual bullet points.
                      </p>
                    )}
                  </div>
                </div>

                {/* Image Attachment Section */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80] mb-2">
                    Visual Reference / Image
                  </label>

                  {selectedNode.image ? (
                    <div className="relative rounded-2xl overflow-hidden border border-[#6B4C7A]/15 bg-[#EFE9DF]">
                      <img
                        src={selectedNode.image}
                        alt="Node visual"
                        className="w-full max-h-44 object-cover cursor-pointer"
                        onClick={() =>
                          setLightboxImage({
                            src: selectedNode.image,
                            title: selectedNode.title,
                          })
                        }
                      />
                      <div className="p-2 bg-[#FDFBF7]/90 backdrop-blur-md flex items-center justify-between border-t border-black/5">
                        <button
                          onClick={() =>
                            setLightboxImage({
                              src: selectedNode.image,
                              title: selectedNode.title,
                            })
                          }
                          className="text-[11px] font-medium text-[#563B63] hover:underline"
                        >
                          View Full Size
                        </button>
                        <button
                          onClick={() => updateSelectedNode({ image: null })}
                          className="text-[11px] font-medium text-[#94435B] hover:underline"
                        >
                          Remove Image
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border border-dashed border-[#6B4C7A]/25 bg-[#F5EFE6] hover:bg-[#EFE9DF] cursor-pointer transition">
                        <Icon name="image" size={18} className="text-[#6B4C7A]" />
                        <span className="text-xs font-medium text-[#28222B]">
                          Upload Image File
                        </span>
                        <span className="text-[10.5px] text-[#7A6F80]">
                          Embedded directly inside your .mindmap file
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>

                      {!showUrlInput ? (
                        <button
                          type="button"
                          onClick={() => setShowUrlInput(true)}
                          className="w-full text-center text-[11px] text-[#645A69] hover:text-[#28222B]"
                        >
                          Or paste an image URL...
                        </button>
                      ) : (
                        <form onSubmit={handleAttachImageUrl} className="flex gap-1.5">
                          <input
                            type="url"
                            value={imageUrlInput}
                            onChange={(e) => setImageUrlInput(e.target.value)}
                            placeholder="https://..."
                            className="flex-1 px-2.5 py-1.5 rounded-xl bg-[#F2ECE2] text-xs outline-none border border-[#6B4C7A]/20"
                          />
                          <button
                            type="submit"
                            className="px-2.5 py-1.5 rounded-xl bg-[#6B4C7A] text-[#FDFBF7] text-xs font-medium"
                          >
                            Link
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>

                {/* Node-Specific Comments */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80] mb-2">
                    Node Comments ({selectedNode.comments?.length || 0})
                  </label>

                  <form onSubmit={handleAddNodeComment} className="space-y-1.5 mb-2.5">
                    <textarea
                      rows={2}
                      value={newNodeComment}
                      onChange={(e) => setNewNodeComment(e.target.value)}
                      placeholder="Jot down thoughts or feedback on this node..."
                      className="w-full px-3 py-2 rounded-xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/30 text-xs outline-none resize-none"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-3 py-1 rounded-lg bg-[#6B4C7A] text-[#FDFBF7] text-xs font-medium hover:bg-[#563B63]"
                      >
                        Post Comment
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2">
                    {selectedNode.comments?.map((c) => (
                      <div
                        key={c.id}
                        className="group p-2.5 rounded-xl bg-[#F5EFE6] border border-[#6B4C7A]/10 text-xs"
                      >
                        <div className="flex items-center justify-between text-[10.5px] text-[#7A6F80] mb-1">
                          <span>{formatTime(c.createdAt)}</span>
                          <button
                            onClick={() => handleDeleteNodeComment(c.id)}
                            className="opacity-0 group-hover:opacity-100 hover:text-[#94435B]"
                          >
                            Delete
                          </button>
                        </div>
                        <p className="text-[#28222B] leading-relaxed whitespace-pre-wrap">
                          {c.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: GENERAL COMMENTS & WORKSPACE OVERVIEW */}
            {rightTab === 'general' && (
              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                <div>
                  <h2 className="text-sm font-semibold text-[#28222B]">
                    General Comments & Synthesis
                  </h2>
                  <p className="text-xs text-[#645A69] mt-0.5">
                    High-level reflections, meeting summaries, and overarching direction saved with your mindmap.
                  </p>
                </div>

                <form onSubmit={handleAddGeneralComment} className="space-y-2">
                  <textarea
                    rows={3}
                    value={newGeneralComment}
                    onChange={(e) => setNewGeneralComment(e.target.value)}
                    placeholder="Write a general comment or summary note..."
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/30 text-xs outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-[#6B4C7A] text-[#FDFBF7] text-xs font-medium hover:bg-[#563B63] transition"
                  >
                    Add General Comment
                  </button>
                </form>

                <div className="space-y-2.5">
                  {mindmap.generalComments?.map((gc) => (
                    <div
                      key={gc.id}
                      className="group p-3 rounded-2xl bg-[#F5EFE6] border border-[#6B4C7A]/10 text-xs"
                    >
                      <div className="flex items-center justify-between text-[10.5px] text-[#7A6F80] mb-1.5">
                        <span className="font-medium text-[#4A3B52]">
                          {gc.author || 'Note'} • {formatTime(gc.createdAt)}
                        </span>
                        <button
                          onClick={() => handleDeleteGeneralComment(gc.id)}
                          className="opacity-0 group-hover:opacity-100 hover:text-[#94435B]"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-[#28222B] leading-relaxed whitespace-pre-wrap">
                        {gc.text}
                      </p>
                    </div>
                  ))}
                  {(!mindmap.generalComments ||
                    mindmap.generalComments.length === 0) && (
                    <div className="text-center py-6 px-3 rounded-2xl bg-[#F5EFE6] border border-dashed border-[#6B4C7A]/20">
                      <p className="text-xs text-[#7A6F80]">
                        No general comments yet. Capture your overarching takeaways here!
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick Map Outline Navigator */}
                <div className="pt-3 border-t border-[#6B4C7A]/10">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A6F80] mb-2">
                    Map Outline ({Object.keys(mindmap.nodes).length} Nodes)
                  </label>
                  <div className="space-y-1">
                    {Object.values(mindmap.nodes).map((n) => {
                      const t = THEMES[n.themeId] || THEMES.core;
                      return (
                        <button
                          key={n.id}
                          onClick={() => {
                            setSelectedNodeId(n.id);
                            setRightTab('node');
                            if (canvasContainerRef.current) {
                              const rect =
                                canvasContainerRef.current.getBoundingClientRect();
                              setViewport((prev) => ({
                                ...prev,
                                x: rect.width / 2 - n.x * prev.zoom - 120,
                                y: rect.height / 2 - n.y * prev.zoom - 60,
                              }));
                            }
                          }}
                          className={`w-full px-2.5 py-1.5 rounded-xl text-left text-xs flex items-center justify-between hover:bg-[#EFE9DF] transition ${
                            selectedNodeId === n.id
                              ? 'bg-[#EFE9DF] font-semibold text-[#28222B]'
                              : 'text-[#4A3B52]'
                          }`}
                        >
                          <span className="truncate flex items-center gap-1.5">
                            <span>{t.emoji}</span>
                            <span className="truncate">{n.title}</span>
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {n.miniNodes?.length > 0 && (
                              <span className="text-[10px] px-1.5 rounded-full bg-[#F6EBD9] text-[#8F5E22] font-semibold">
                                +{n.miniNodes.length}
                              </span>
                            )}
                            {n.image && (
                              <Icon name="image" size={11} className="text-[#7A6F80]" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* =====================================================================
          CUSTOM MACOS MODALS & FLOATING NOTIFICATIONS (No alert/confirm)
         ===================================================================== */}
      {quickCaptureOpen && (
        <div
          onClick={() => setQuickCaptureOpen(false)}
          className="fixed inset-0 bg-black/25 backdrop-blur-xs flex items-start justify-center pt-20 z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FDFBF7]/95 backdrop-blur-2xl border border-[#6B4C7A]/20 shadow-[0_24px_60px_-12px_rgba(40,34,43,0.3)] rounded-2xl p-4"
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#6B4C7A] text-[#FDFBF7] flex items-center justify-center">
                  <Icon name="menuBarNode" size={13} />
                </span>
                <span className="text-xs font-bold text-[#28222B]">
                  Quick Capture Node
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuickCaptureOpen(false);
                  setMenuBarSetupOpen(true);
                }}
                className="text-[11px] font-semibold text-[#6B4C7A] hover:underline flex items-center gap-1"
              >
                <Icon name="terminal" size={11} />
                <span>Pin to Mac Menu Bar</span>
              </button>
            </div>

            <form onSubmit={handleQuickCaptureSubmit} className="space-y-2.5">
              <input
                ref={quickInputRef}
                type="text"
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="Capture a fleeting thought, paper, or assay..."
                className="w-full px-3 py-2 rounded-xl bg-[#F2ECE2] focus:bg-[#FDFBF7] border border-[#6B4C7A]/25 focus:border-[#6B4C7A] text-xs font-medium text-[#28222B] outline-none"
              />

              <div className="flex flex-wrap gap-1">
                {Object.values(THEMES).map((t) => {
                  const active = quickThemeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setQuickThemeId(t.id)}
                      style={{
                        backgroundColor: active ? t.border : t.badgeBg,
                        color: active ? '#FDFBF7' : t.badgeText,
                      }}
                      className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold transition flex items-center gap-1"
                    >
                      <span>{t.emoji}</span>
                      <span>{t.label.split('/')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#645A69] shrink-0">Attach to:</span>
                <select
                  value={quickParentId}
                  onChange={(e) => setQuickParentId(e.target.value)}
                  className="flex-1 px-2.5 py-1 rounded-lg bg-[#F2ECE2] border border-[#6B4C7A]/15 text-[11.5px] text-[#28222B] outline-none truncate"
                >
                  {Object.values(mindmap.nodes).map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.title || 'Untitled Idea'}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
                placeholder="Optional note, hypothesis, or caveat..."
                className="w-full px-3 py-1.5 rounded-xl bg-[#F5EFE6] focus:bg-[#FDFBF7] border border-transparent focus:border-[#6B4C7A]/25 text-[11.5px] outline-none"
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10.5px] text-[#7A6F80]">
                  Shortcut: <kbd className="font-semibold">⌘⇧N</kbd> or{' '}
                  <kbd className="font-semibold">⌥Space</kbd>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQuickCaptureOpen(false)}
                    className="px-2.5 py-1 rounded-lg text-[11px] text-[#645A69] hover:bg-[#EFE9DF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1 rounded-lg bg-[#6B4C7A] hover:bg-[#563B63] text-[#FDFBF7] text-[11.5px] font-semibold shadow-xs transition"
                  >
                    Add Node ↵
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmNewOpen && (
        <div className="fixed inset-0 bg-black/25 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#6B4C7A]/15 max-w-xs w-full p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-[#F6EBD9] text-[#8F5E22] flex items-center justify-center mx-auto mb-3 text-lg">
              ✦
            </div>
            <h3 className="text-sm font-bold text-[#28222B]">
              Create a New Mindmap?
            </h3>
            <p className="text-xs text-[#645A69] mt-1.5 leading-relaxed">
              Your current map is cached locally, or you can save it to a{' '}
              <code className="text-[#563B63]">.mindmap</code> file first.
            </p>
            <div className="mt-4 flex flex-col gap-1.5">
              <button
                onClick={handleCreateNewMap}
                className="w-full py-2 rounded-xl bg-[#6B4C7A] text-[#FDFBF7] text-xs font-semibold hover:bg-[#563B63]"
              >
                Start Fresh Map
              </button>
              <button
                onClick={() => setConfirmNewOpen(false)}
                className="w-full py-2 rounded-xl bg-[#EFE9DF] text-[#28222B] text-xs font-medium hover:bg-[#E5DDD0]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-6 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FDFBF7] rounded-2xl overflow-hidden shadow-2xl max-w-3xl max-h-[85vh] flex flex-col cursor-default"
          >
            <div className="px-4 py-2.5 border-b border-[#6B4C7A]/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#28222B]">
                {lightboxImage.title}
              </span>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-1 rounded-lg hover:bg-[#EFE9DF] text-[#645A69]"
              >
                <Icon name="x" size={15} />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-[75vh] object-contain bg-[#F4EFE6]"
            />
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-[#4A3B52]/95 backdrop-blur-xl text-[#FDFBF7] text-xs font-medium shadow-lg flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                toast.tone === 'success'
                  ? 'bg-[#8EB096]'
                  : toast.tone === 'error'
                  ? 'bg-[#CC7891]'
                  : 'bg-[#C9934E]'
              }`}
            />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* macOS Menu Bar & Shortcuts Integration Modal */}
      {menuBarSetupOpen && (
        <div
          onClick={() => setMenuBarSetupOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#6B4C7A]/20 max-w-lg w-full p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-[#EFE7F4] text-[#563B63] flex items-center justify-center">
                  <Icon name="menuBarNode" size={15} />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#28222B]">
                    macOS Menu Bar Integration
                  </h3>
                  <p className="text-[11px] text-[#645A69]">
                    Add nodes straight from your Mac’s native top menu bar
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMenuBarSetupOpen(false)}
                className="p-1 rounded-lg hover:bg-[#EFE9DF] text-[#645A69]"
              >
                <Icon name="x" size={14} />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-[#3F3645] leading-relaxed">
              <div className="p-3 rounded-xl bg-[#F5EFE6] border border-[#6B4C7A]/12">
                <p className="font-semibold text-[#563B63] mb-1">
                  1. macOS Shortcuts Menu Bar Action (Recommended)
                </p>
                <p className="text-[11.5px] mb-2">
                  Open macOS <strong>Shortcuts.app</strong> → New Shortcut → add{' '}
                  <em>“Ask for Text”</em> → <em>“Open URLs”</em> with the hook below (append{' '}
                  <code className="text-[#94435B]">&amp;auto=1</code> to add silently without opening a prompt), then check{' '}
                  <strong>Pin in Menu Bar</strong> in Shortcut Details.
                </p>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const base = window.location.href.split('?')[0];
                      const hookUrl = `${base}?action=add-node&theme=concept&auto=1&title=`;
                      navigator.clipboard?.writeText(hookUrl);
                      showToast('Copied Instant Add Menu Bar URL', 'success');
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-[#6B4C7A] hover:bg-[#563B63] text-[#FDFBF7] text-[11px] font-semibold transition"
                  >
                    Copy Instant-Add URL
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const base = window.location.href.split('?')[0];
                      const popoverUrl = `${base}?mode=menubar`;
                      navigator.clipboard?.writeText(popoverUrl);
                      showToast('Copied Compact Menu Bar Popover URL', 'success');
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-[#4A6B53] hover:bg-[#395440] text-[#FDFBF7] text-[11px] font-semibold transition"
                  >
                    Copy Menu Bar Popover URL
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#F5EFE6] border border-[#6B4C7A]/12">
                <p className="font-semibold text-[#395440] mb-1">
                  2. Native macOS Tray / NSStatusBar Bridge
                </p>
                <p className="text-[11px] text-[#5B5063] mb-1.5">
                  If running inside a macOS WebView / Electron / Tauri menu bar wrapper, point the tray popover to{' '}
                  <code className="text-[#563B63]">?mode=menubar</code> or invoke{' '}
                  <code className="text-[#563B63]">window.LuminaMapBridge.quickAddNode(...)</code>—changes sync live via{' '}
                  <code>BroadcastChannel</code>.
                </p>
                <pre className="p-2 rounded-lg bg-[#EFE9DF] text-[10px] text-[#28222B] overflow-x-auto font-mono">
                  {`window.LuminaMapBridge.quickAddNode({ title: "New Idea", themeId: "concept" })`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
