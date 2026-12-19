// Display order is left to right. Add an entry with the logo's SVG contents
// and viewBox (defaults to 0 0 24 24), then run node scripts/generate-contributor-badges.mjs.
// Use currentColor for theme-aware fills or strokes. Fixed brand colors stay unchanged.
export const repositories = [
  {
    id: "openai-agents",
    name: "OpenAI Agents",
    fullName: "OpenAI Agents SDK",
    href: "https://github.com/openai/openai-agents-python/pull/6479/",
    accent: "#95A8BF",
    icon: `
      <path fill="currentColor" d="M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z"/>`,
  },
  {
    id: "nvidia-nemoclaw",
    name: "NemoClaw",
    fullName: "NVIDIA NemoClaw",
    href: "https://github.com/NVIDIA/NemoClaw/pull/15144",
    accent: "#76B900",
    iconColor: "#76B900",
    lightIconColor: "#558500",
    icon: `
      <g fill="currentColor">
        <!-- NVIDIA mark from Simple Icons -->
        <path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z"/>
      </g>`,
  },
  {
    id: "meta-astryx",
    name: "Meta Astryx",
    href: "https://github.com/meta/astryx/pulls?q=is%3Apr+is%3Amerged+author%3Ajonxsong",
    accent: "#4EAAFA",
    iconColor: "#4EAAFA",
    lightIconColor: "#0866FF",
    icon: `
      <g fill="currentColor">
        <!-- Meta mark from Simple Icons -->
        <path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/>
      </g>`,
  },
  {
    id: "microsoft-huabu",
    name: "Huabu",
    fullName: "Microsoft Huabu",
    href: "https://github.com/microsoft/Huabu/pulls?q=is%3Apr+is%3Amerged+author%3Ajonxsong",
    accent: "#EE7259",
    viewBox: "0 0 16 16",
    icon: `
      <rect width="7" height="7" fill="#F25022"/>
      <rect x="9" width="7" height="7" fill="#7FBA00"/>
      <rect y="9" width="7" height="7" fill="#00A4EF"/>
      <rect x="9" y="9" width="7" height="7" fill="#FFB900"/>`,
  },
  {
    id: "mcp-rust-sdk",
    name: "MCP Rust SDK",
    href: "https://github.com/modelcontextprotocol/rust-sdk/pulls?q=is%3Apr+is%3Amerged+author%3Ajonxsong",
    accent: "#2DD4BF",
    icon: `
      <g fill="currentColor">
        <!-- Model Context Protocol mark from Simple Icons -->
        <path d="M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245"/>
      </g>`,
  },
  {
    id: "rustdesk",
    name: "RustDesk",
    href: "https://github.com/rustdesk/rustdesk/pulls?q=is%3Apr+is%3Amerged+author%3Ajonxsong",
    accent: "#00B7E1",
    viewBox: "66.993 897.484 26 26",
    icon: `
      <!-- RustDesk mark from rustdesk/rustdesk res/logo.svg -->
      <defs>
        <linearGradient id="rustdesk-mark" x1="14.8%" y1="85.1%" x2="84.5%" y2="15.4%">
          <stop offset="0" stop-color="#0071FF"/>
          <stop offset="1" stop-color="#00BFE1"/>
        </linearGradient>
      </defs>
      <path fill="url(#rustdesk-mark)" d="m89.318 903.552-2.135 2.122c-.376.337-.558.879-.347 1.337 1.422 2.976.882 6.524-1.452 8.856-2.335 2.331-5.887 2.87-8.866 1.449-.439-.197-.954-.03-1.292.312l-2.17 2.167a1.154 1.154 0 0 0 .208 1.81 13.005 13.005 0 0 0 15.91-1.912 12.97 12.97 0 0 0 1.956-15.887 1.154 1.154 0 0 0-1.812-.254zm-18.467-2.305a12.969 12.969 0 0 0-2.02 15.885 1.154 1.154 0 0 0 1.812.254l2.124-2.11c.385-.336.572-.884.359-1.348-1.423-2.976-.884-6.524 1.451-8.856 2.334-2.332 5.887-2.871 8.866-1.45.434.194.942.033 1.281-.3l2.182-2.18a1.152 1.152 0 0 0-.208-1.81 13.009 13.009 0 0 0-15.893 1.973z"/>`,
  },
  {
    id: "openapi",
    name: "Openapi®",
    href: "https://github.com/openapi/contributors",
    accent: "#AE78D1",
    viewBox: ".7 7.4 26.6 26.6",
    icon: `
      <!-- Openapi mark from openapi.com/assets/images/header-logo3.svg -->
      <circle cx="14" cy="20.7" r="13.3" fill="#6D3E91"/>
      <g fill="#FFFFFF">
        <path d="M14.1 24.3c0-1 .8-1.7 1.7-1.7h6.5c1 0 1.7 .8 1.7 1.7s-.8 1.7-1.7 1.7h-6.5c-.9 .1-1.7-.7-1.7-1.7Z"/>
        <path d="M13.3 21c-.7 .7-1.8 .7-2.5 0l-4.6-4.6c-.7-.7-.7-1.8 0-2.5s1.8-.7 2.5 0l4.6 4.6c.7 .7 .7 1.8 0 2.5Z"/>
        <path d="M13.3 18.6c.7 .7 .7 1.8 0 2.5l-4.6 4.6c-.7 .7-1.8 .7-2.5 0s-.7-1.8 0-2.5l4.6-4.6c.7-.7 1.8-.7 2.5 0Z"/>
      </g>`,
  },
  {
    id: "agent-swarm",
    name: "Agent Swarm",
    href: "https://github.com/desplega-ai/agent-swarm/pulls?q=is%3Apr+is%3Amerged+author%3Ajonxsong",
    accent: "#EAAA36",
    iconColor: "#CE9010",
    lightIconColor: "#A96900",
    viewBox: "0 0 512 512",
    icon: `
      <g overflow="hidden" fill="none" stroke="currentColor" stroke-width="30" stroke-linejoin="round">
        <!-- Vector version of the Agent Swarm mark at agent-swarm.dev/logo.png -->
        <path d="M256 92 397 173v166l-141 81-141-81V173Z"/>
        <path d="M-16 72 94 135 231 56v-66 M281-10v66l137 79 110-63 M-16 113l85 49v188l-85 49 M528 113l-85 49v188l85 49 M-16 440l110-63 137 79v66 M281 522v-66l137-79 110 63"/>
      </g>`,
  },
  {
    id: "omniroute",
    name: "OmniRoute",
    href: "https://github.com/cheaper-inference/OmniRoute/pull/21140",
    accent: "#D8FF00",
    viewBox: "0 0 48 48",
    icon: `
      <!-- OmniRoute product mark from cheaper-inference/OmniRoute packages/ui-kit/src/keak-product-vectors.ts -->
      <rect x=".75" y=".75" width="46.5" height="46.5" rx="10.5" fill="#D8FF00" stroke="#040D10" stroke-width="1.5"/>
      <g transform="translate(10 10) scale(1.166667)" fill="none" stroke="#040D10" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m10.586 5.414-5.172 5.172m13.172 2.828-5.172 5.172M6 12h12"/>
        <circle cx="12" cy="20" r="2"/>
        <circle cx="12" cy="4" r="2"/>
        <circle cx="20" cy="12" r="2"/>
        <circle cx="4" cy="12" r="2"/>
      </g>`,
  },
];
