/** Server-only destinations for Process artifacts. Do not import from client. */

export const PROCESS_ARTIFACT_URLS: Record<string, string> = {
  "ux-research":
    "https://docs.google.com/spreadsheets/d/19-spf0AmUazGxzbA1wlFtuymg43b0sP3OJlGwTKRcxA/edit?usp=sharing",
  "competitive-analysis": "https://www.figma.com/deck/hmRUaP31eUZQWuVOBhyV8l",
  "user-flow":
    "https://www.figma.com/board/Sz6hSEdj4RpWmWklzVHQBV/User-flow?node-id=333-1535&p=f&t=nyhtuGdnAa04XYos-11",
  "design-system":
    "https://www.figma.com/design/id4Disv9DDkRI11bYPLjjh/WowDao-UI--Copy-?node-id=0-1&p=f&t=eXc3YfhytcVFzgGQ-11",
  "kit-design":
    "https://www.figma.com/design/51S0IxyUGGuqD2W0wX3TFa/%F0%9F%90%8B-KIT-%D0%91%D0%A4%D0%9B-%C2%B7-UI-design--Copy-?node-id=6-6183&p=f&t=Jbzl7Uzt7EXbiZui-11",
  "cabinet-deck": "https://www.figma.com/deck/zzkqtsOrRbveblhPL3r6Uf",
  "kit-site": "https://gitlab.com/burakovskiserje/kit-corporate",
};

export function isProcessArtifactId(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(PROCESS_ARTIFACT_URLS, id);
}
