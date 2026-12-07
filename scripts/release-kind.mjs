// SPDX-FileCopyrightText: Copyright (C) 2026 unlucio and the Bespok3d contributors
// SPDX-License-Identifier: AGPL-3.0-or-later
const RELEASE_KINDS = new Set(['live', 'prerelease', 'draft'])
// A Staging version ends in -pre, or in -pre.N once it carries a build number (1.2.3-pre.4).
const CANDIDATE_SUFFIX = /-pre(\.[1-9][0-9]*)?$/

export function atomReleaseKind(atom) {
  const kind = atom.release_kind ?? 'live'
  if (!RELEASE_KINDS.has(kind)) throw new Error(`invalid atom release_kind: ${kind}`)
  if (atom.release_kind !== undefined && CANDIDATE_SUFFIX.test(String(atom.version)) !== (kind !== 'live')) throw new Error(`atom version/kind mismatch: ${atom.name}`)
  return kind
}
