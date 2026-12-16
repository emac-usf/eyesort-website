export const DOCS_NAV = [
  {
    title: "Start Here",
    items: [
      { title: "Overview and Scope", href: "/docs" },
      { title: "User Manual", href: "/docs/user-manual" },
      { title: "System and Data Requirements", href: "/docs/start-here/requirements" },
      { title: "Install and Upgrade", href: "/docs/start-here/install-upgrade" },
      { title: "Prepare EEG Events and IA File", href: "/docs/start-here/prepare-inputs" },
      { title: "First Run with Sample Data", href: "/docs/start-here/first-run" },
    ],
  },
  {
    title: "Workflow",
    items: [
      { title: "Load One Dataset or a Batch", href: "/docs/workflow/load-datasets" },
      { title: "Configure Text Interest Areas", href: "/docs/workflow/configure-text-ias" },
      { title: "Inspect Parsed Regions and QC", href: "/docs/workflow/inspect-qc" },
      { title: "Import Additional IA Columns", href: "/docs/workflow/import-ia-columns" },
      { title: "Build and Apply a Label Queue", href: "/docs/workflow/label-queue" },
      { title: "Choose or Convert Event Formats", href: "/docs/workflow/event-formats" },
      { title: "Generate a BINLISTER BDF", href: "/docs/workflow/generate-bdf" },
      { title: "Export and Rerun a Script", href: "/docs/workflow/export-script" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { title: "Condition and Item Matching", href: "/docs/concepts/trigger-matching" },
      { title: "Region and Word Boundaries", href: "/docs/concepts/text-geometry" },
      { title: "Passes, Fixations, Skips, Regressions", href: "/docs/concepts/passes-fixations" },
      { title: "Region and Saccade Criteria", href: "/docs/concepts/region-saccade-criteria" },
      { title: "CCRRLL Codes and Conflicts", href: "/docs/concepts/codes-conflicts" },
      { title: "Behavior-Contingent FRPs", href: "/docs/concepts/behavior-frps" },
    ],
  },
  {
    title: "Guides",
    items: [
      { title: "Single-Dataset Workflow", href: "/docs/guides/single-dataset" },
      { title: "Batch Workflow and Naming", href: "/docs/guides/batch-workflow" },
      { title: "Right-to-Left Stimuli", href: "/docs/guides/right-to-left" },
      { title: "Custom EYE-EEG Field Names", href: "/docs/guides/custom-field-names" },
      { title: "ERPLAB and BINLISTER Handoff", href: "/docs/guides/erplab-binlister" },
      { title: "FRP and Deconvolution Use", href: "/docs/guides/frp-deconvolution" },
    ],
  },
  {
    title: "Reference",
    items: [
      { title: "GUI Field Reference", href: "/docs/reference/gui-fields" },
      { title: "MATLAB API", href: "/docs/reference/matlab-api" },
      { title: "IA and Label Config Schemas", href: "/docs/reference/schemas" },
      { title: "EEG and Event Fields", href: "/docs/reference/eeg-fields" },
      { title: "Output Files and Directories", href: "/docs/reference/outputs" },
      { title: "Diagnostics and Conflict Policy", href: "/docs/reference/diagnostics" },
    ],
  },
  {
    title: "Help",
    items: [
      { title: "Troubleshooting by Step", href: "/docs/help/troubleshooting" },
      { title: "FAQ", href: "/docs/help/faq" },
      { title: "Compatibility and Limitations", href: "/docs/help/limitations" },
      { title: "Report a Reproducible Issue", href: "/docs/help/reproducible-issue" },
    ],
  },
];
