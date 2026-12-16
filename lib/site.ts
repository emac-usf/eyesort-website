export const SITE = {
  name: "EyeSort",
  url: "https://www.eyesort.org",
  description:
    "Region-aware fixation-event labeling for synchronized EEG and eye-tracking reading data in EEGLAB.",
} as const;

export const RELEASE = {
  version: "1.0",
  tag: "v1.0",
  published: "2026-07-09",
  verified: "2026-10-07",
  pluginAsset: "eyesort1.0.zip",
  sampleAsset: "EyeSort_Compatible_Files.zip",
  manualAsset: "EyeSort_Manual.pdf",
} as const;

const releaseAsset = (filename: string) =>
  `https://github.com/emac-usf/EyeSort/releases/latest/download/${filename}`;

const eyeSortDoi = "10.3758/s13428-026-03242-3";

export const PROJECT_LINKS = {
  githubOrg: "https://github.com/emac-usf",
  githubRepo: "https://github.com/emac-usf/EyeSort",
  githubWebsiteRepo: "https://github.com/emac-usf/eyesort-website",
  githubIssues: "https://github.com/emac-usf/EyeSort/issues",
  githubDiscussions: "https://github.com/emac-usf/EyeSort/discussions",
  githubReleases: "https://github.com/emac-usf/EyeSort/releases",
  latestRelease: "https://github.com/emac-usf/EyeSort/releases/latest",
  pluginZip: releaseAsset(RELEASE.pluginAsset),
  sampleDataset: releaseAsset(RELEASE.sampleAsset),
  userManual: `https://github.com/emac-usf/EyeSort/releases/download/${RELEASE.tag}/${RELEASE.manualAsset}`,
  osfProject: "https://osf.io/zx4un",
  contactEmail: "smilliga@usf.edu",
  labWebsite: "https://emac-usf.com",
} as const;

export const AUTHORS = [
  {
    name: "Brandon Snyder",
    email: "snyderb96@gmail.com",
    affiliation:
      "Bellini College of Artificial Intelligence, Cybersecurity and Computing, University of South Florida",
    contribution: "Methodology, software, validation lead, and visualization lead",
  },
  {
    name: "Sara Milligan, Ph.D.",
    email: "smilliga@usf.edu",
    affiliation: "Department of Psychology, University of South Florida",
    contribution:
      "Conceptualization, data curation, methodology, supervision, and validation",
  },
  {
    name: "Elizabeth R. Schotter, Ph.D.",
    email: "eschotter@usf.edu",
    affiliation: "Department of Psychology, University of South Florida",
    contribution:
      "Conceptualization, funding acquisition, project administration, resources, and supervision",
  },
] as const;

const citation = {
  authors: "Snyder, B., Milligan, S., & Schotter, E. R.",
  year: "2027",
  title:
    "EyeSort: an EEGLAB-integrated toolbox for behaviorally informed event marking in EEG-EM co-registered reading data",
  venue: "Behavior Research Methods, 59, 7",
  doi: eyeSortDoi,
  doiUrl: `https://doi.org/${eyeSortDoi}`,
  href: `https://link.springer.com/article/${eyeSortDoi}`,
} as const;

export const CITATION = {
  ...citation,
  text: `${citation.authors} (${citation.year}). ${citation.title}. ${citation.venue}.`,
} as const;
