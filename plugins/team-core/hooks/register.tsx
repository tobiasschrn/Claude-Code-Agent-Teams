import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { AgentStatus, Runs } from '../types'

// team-core: Agent-Leiste (das Routing kommt als SessionStart-Hook aus routing.md)
//            Agent-Leiste über dem Eingabefeld – zeigt die Figuren des aktiven Teams und wer gerade arbeitet.

type Sprite = { w: number; h: number; body: string; tool: string; anim: string; pivot: number[] }

// Pixel-Figuren auf Basis des Claude-Code-Maskottchens (aus motion-band übernommen).
const SPRITES: Record<string, Sprite> = {"lektor": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"8\" y=\"10\" width=\"3\" height=\"2\" fill=\"#A8D8EA\"/><rect x=\"13\" y=\"10\" width=\"3\" height=\"2\" fill=\"#A8D8EA\"/><rect x=\"11\" y=\"10\" width=\"2\" height=\"1\" fill=\"#1F1A17\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"9\" y=\"6\" width=\"6\" height=\"2\" fill=\"#5C5C5C\"/><rect x=\"11\" y=\"5\" width=\"2\" height=\"1\" fill=\"#5C5C5C\"/>", "tool": "<rect x=\"19\" y=\"7\" width=\"5\" height=\"8\" fill=\"#8B5A2B\"/><rect x=\"20\" y=\"8\" width=\"3\" height=\"6\" fill=\"#F4EFE6\"/><rect x=\"21\" y=\"6\" width=\"1\" height=\"2\" fill=\"#5C5C5C\"/><rect x=\"20\" y=\"9\" width=\"3\" height=\"1\" fill=\"#9A9A9A\"/><rect x=\"20\" y=\"11\" width=\"2\" height=\"1\" fill=\"#9A9A9A\"/><rect x=\"20\" y=\"13\" width=\"1\" height=\"1\" fill=\"#C8402B\"/><rect x=\"21\" y=\"12\" width=\"1\" height=\"1\" fill=\"#C8402B\"/>", "anim": "rotate", "pivot": [19, 12]}, "entdecker": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"8\" y=\"3\" width=\"8\" height=\"3\" fill=\"#D8C38E\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"1\" fill=\"#D8C38E\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"1\" fill=\"#6B4220\"/><rect x=\"5\" y=\"6\" width=\"14\" height=\"1\" fill=\"#D8C38E\"/><rect x=\"6\" y=\"7\" width=\"12\" height=\"1\" fill=\"#D8C38E\"/>", "tool": "<rect x=\"20\" y=\"10\" width=\"1\" height=\"2\" fill=\"#6B4220\"/><rect x=\"19\" y=\"4\" width=\"4\" height=\"1\" fill=\"#5C5C5C\"/><rect x=\"19\" y=\"9\" width=\"4\" height=\"1\" fill=\"#5C5C5C\"/><rect x=\"18\" y=\"5\" width=\"1\" height=\"4\" fill=\"#5C5C5C\"/><rect x=\"23\" y=\"5\" width=\"1\" height=\"4\" fill=\"#5C5C5C\"/><rect x=\"19\" y=\"5\" width=\"4\" height=\"4\" fill=\"#A8D8EA\"/><rect x=\"19\" y=\"5\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/>", "anim": "rotate", "pivot": [19, 12]}, "zeichner": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"7\" y=\"6\" width=\"10\" height=\"2\" fill=\"#6A4C93\"/><rect x=\"9\" y=\"5\" width=\"7\" height=\"1\" fill=\"#6A4C93\"/><rect x=\"5\" y=\"7\" width=\"3\" height=\"1\" fill=\"#4B3570\"/><rect x=\"13\" y=\"4\" width=\"1\" height=\"1\" fill=\"#4B3570\"/><rect x=\"0\" y=\"8\" width=\"4\" height=\"6\" fill=\"#F4EFE6\"/><rect x=\"0\" y=\"8\" width=\"4\" height=\"1\" fill=\"#5C5C5C\"/><rect x=\"1\" y=\"10\" width=\"2\" height=\"1\" fill=\"#9A9A9A\"/><rect x=\"1\" y=\"12\" width=\"1\" height=\"1\" fill=\"#9A9A9A\"/><rect x=\"2\" y=\"11\" width=\"1\" height=\"2\" fill=\"#C8402B\"/>", "tool": "<rect x=\"20\" y=\"6\" width=\"1\" height=\"5\" fill=\"#F2C14E\"/><rect x=\"21\" y=\"6\" width=\"1\" height=\"5\" fill=\"#C99A2E\"/><rect x=\"20\" y=\"5\" width=\"2\" height=\"1\" fill=\"#D8C38E\"/><rect x=\"20\" y=\"4\" width=\"1\" height=\"1\" fill=\"#1F1A17\"/><rect x=\"20\" y=\"11\" width=\"2\" height=\"1\" fill=\"#E89AAB\"/>", "anim": "rotate", "pivot": [20, 12]}, "bauarbeiter": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"7\" y=\"4\" width=\"10\" height=\"3\" fill=\"#F2C14E\"/><rect x=\"8\" y=\"3\" width=\"8\" height=\"1\" fill=\"#F2C14E\"/><rect x=\"5\" y=\"7\" width=\"14\" height=\"1\" fill=\"#C99A2E\"/><rect x=\"11\" y=\"3\" width=\"2\" height=\"4\" fill=\"#C99A2E\"/>", "tool": "<rect x=\"20\" y=\"6\" width=\"1\" height=\"6\" fill=\"#8B5A2B\"/><rect x=\"18\" y=\"4\" width=\"5\" height=\"2\" fill=\"#9A9A9A\"/><rect x=\"18\" y=\"5\" width=\"5\" height=\"1\" fill=\"#5C5C5C\"/>", "anim": "rotate", "pivot": [20, 12]}, "regisseur": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"7\" y=\"5\" width=\"10\" height=\"3\" fill=\"#C8402B\"/><rect x=\"8\" y=\"4\" width=\"8\" height=\"1\" fill=\"#C8402B\"/><rect x=\"15\" y=\"7\" width=\"5\" height=\"1\" fill=\"#8E2A1C\"/><rect x=\"11\" y=\"4\" width=\"2\" height=\"1\" fill=\"#8E2A1C\"/><rect x=\"19\" y=\"8\" width=\"5\" height=\"5\" fill=\"#1F1A17\"/><rect x=\"20\" y=\"9\" width=\"3\" height=\"1\" fill=\"#FFFFFF\"/><rect x=\"20\" y=\"11\" width=\"2\" height=\"1\" fill=\"#9A9A9A\"/>", "tool": "<rect x=\"19\" y=\"6\" width=\"5\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"19\" y=\"6\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/><rect x=\"21\" y=\"6\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/><rect x=\"23\" y=\"6\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/><rect x=\"20\" y=\"7\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/><rect x=\"22\" y=\"7\" width=\"1\" height=\"1\" fill=\"#FFFFFF\"/>", "anim": "clap", "pivot": [19, 8]}, "musiker": {"w": 24, "h": 19, "body": "<rect x=\"6\" y=\"8\" width=\"12\" height=\"7\" fill=\"#D97757\"/><rect x=\"17\" y=\"8\" width=\"1\" height=\"7\" fill=\"#B85C3E\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"1\" fill=\"#B85C3E\"/><rect x=\"9\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"14\" y=\"10\" width=\"1\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"18\" y=\"11\" width=\"2\" height=\"2\" fill=\"#D97757\"/><rect x=\"7\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"9\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"14\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"16\" y=\"15\" width=\"1\" height=\"3\" fill=\"#D97757\"/><rect x=\"7\" y=\"4\" width=\"10\" height=\"1\" fill=\"#1F1A17\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"3\" fill=\"#1F1A17\"/><rect x=\"17\" y=\"5\" width=\"1\" height=\"3\" fill=\"#1F1A17\"/><rect x=\"4\" y=\"8\" width=\"3\" height=\"3\" fill=\"#5C5C5C\"/><rect x=\"17\" y=\"8\" width=\"3\" height=\"3\" fill=\"#5C5C5C\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#C8402B\"/><rect x=\"18\" y=\"9\" width=\"1\" height=\"1\" fill=\"#C8402B\"/>", "tool": "<rect x=\"21\" y=\"1\" width=\"1\" height=\"5\" fill=\"#1F1A17\"/><rect x=\"22\" y=\"1\" width=\"1\" height=\"1\" fill=\"#1F1A17\"/><rect x=\"23\" y=\"2\" width=\"1\" height=\"1\" fill=\"#1F1A17\"/><rect x=\"19\" y=\"5\" width=\"2\" height=\"2\" fill=\"#1F1A17\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"4\" fill=\"#6A4C93\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#6A4C93\"/><rect x=\"0\" y=\"6\" width=\"2\" height=\"2\" fill=\"#6A4C93\"/>", "anim": "float", "pivot": [0, -3]}}

type Member = { id: string; label: string; sprite: string }
// name: so nennt Tobias das Team in einer Nachricht („Grafik-Team“; „Traffic-Team“ schreibt die Spracheingabe dafür).
type Team = { title: string; skill: RegExp; name: RegExp; members: Member[] }

const TEAMS: Record<string, Team> = {
  design: {
    title: 'Design',
    skill: /^design:design$/,
    name: /\b(design|grafik|graphic|traffic)[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'briefer', label: 'Briefer', sprite: 'lektor' },
      { id: 'scout', label: 'Scout', sprite: 'entdecker' },
      { id: 'art-director', label: 'Art Director', sprite: 'regisseur' },
      { id: 'illustrator', label: 'Illustrator', sprite: 'zeichner' },
      { id: 'web-designer', label: 'Web', sprite: 'bauarbeiter' },
      { id: 'grafik-designer', label: 'Grafik', sprite: 'zeichner' },
      { id: 'kritiker', label: 'Kritiker', sprite: 'lektor' },
    ],
  },
  build: {
    title: 'Build',
    skill: /^build:build$/,
    name: /\b(build|code|coding|entwickler)[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'scout', label: 'Scout', sprite: 'entdecker' },
      { id: 'planer', label: 'Planer', sprite: 'zeichner' },
      { id: 'web-entwickler', label: 'Web-Dev', sprite: 'bauarbeiter' },
      { id: 'allround-entwickler', label: 'Allround-Dev', sprite: 'bauarbeiter' },
      { id: 'tester', label: 'Tester', sprite: 'regisseur' },
      { id: 'reviewer', label: 'Reviewer', sprite: 'lektor' },
    ],
  },
  research: {
    title: 'Research',
    skill: /^research:research$/,
    name: /\b(research|recherche)[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'planer', label: 'Planer', sprite: 'zeichner' },
      { id: 'sammler', label: 'Sammler', sprite: 'entdecker' },
      { id: 'pruefer', label: 'Prüfer', sprite: 'lektor' },
      { id: 'autor', label: 'Autor', sprite: 'zeichner' },
    ],
  },
  content: {
    title: 'Content',
    skill: /^content:content$/,
    name: /\b(content|text|texter)[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'stratege', label: 'Stratege', sprite: 'entdecker' },
      { id: 'texter', label: 'Texter', sprite: 'zeichner' },
      { id: 'lektor', label: 'Lektor', sprite: 'lektor' },
    ],
  },
  motion: {
    title: 'Motion',
    skill: /^motion:motion$|saas-animation|motion-graphics/i,
    name: /\b(motion|animations?)[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'brief-reviewer', label: 'Brief-Reviewer', sprite: 'lektor' },
      { id: 'asset-scout', label: 'Asset-Scout', sprite: 'entdecker' },
      { id: 'storyboarder', label: 'Storyboarder', sprite: 'zeichner' },
      { id: 'builder', label: 'Builder', sprite: 'bauarbeiter' },
      { id: 'reviewer', label: 'Reviewer', sprite: 'regisseur' },
      { id: 'sound', label: 'Sound', sprite: 'musiker' },
    ],
  },
  insy: {
    title: 'INSY',
    skill: /^(insy:)?insy-aufgabe$/,
    name: /\binsy[\s-]*(sub-?agent(en)?[\s-]*)?team\b/i,
    members: [
      { id: 'zuteiler', label: 'Zuteiler', sprite: 'zeichner' },
      { id: 'queries', label: 'Queries', sprite: 'bauarbeiter' },
      { id: 'screenshots', label: 'Screenshots', sprite: 'regisseur' },
      { id: 'theorie', label: 'Theorie', sprite: 'lektor' },
      { id: 'reviewer', label: 'Reviewer', sprite: 'lektor' },
    ],
  },
}

const FIGURE_HEIGHT = 46
const BOB_PADDING = 3

const isShown = atom({ plugin: 'team-core', key: 'isShown' } as const, false)
const activeTeam = atom({ plugin: 'team-core', key: 'activeTeam' } as const, '')
const runs = atom({ plugin: 'team-core', key: 'runs' } as const, {} as Runs)

const MOTION_WORDS = /\b(animation|animationen|motion|storyboard|reel|imagefilm)\b/i
const TEAM_KEYS = Object.keys(TEAMS).join('|')
const AGENT_TYPE = new RegExp(`(?:^|:)(${TEAM_KEYS})[:-]([a-z-]+)$`)
const ROLE_NAME = new RegExp(`\\b(${TEAM_KEYS}):([a-z-]+)`)
const ROLE_INTRO = new RegExp(`\\bAgent[\\s*\`„"]+(${TEAM_KEYS}):([a-z-]+)`, 'i')
const ROLE_FILE = new RegExp(`/(${TEAM_KEYS})/agents/([a-z-]+)\\.md`)
const TEAM_SKILL_FILE = new RegExp(`/plugins/(${TEAM_KEYS})/skills/[^/]+/SKILL\\.md$`)

const teamOfSkill = (skill: string) => Object.keys(TEAMS).find(key => TEAMS[key]?.skill.test(skill) ?? false)
const teamOfText = (text: string) => Object.keys(TEAMS).find(key => TEAMS[key]?.name.test(text) ?? false)

const memberIn = (text: string, pattern: RegExp) => {
  const [, team = '', id = ''] = pattern.exec(text) ?? []
  return TEAMS[team]?.members.some(member => member.id === id) ? { team, id } : undefined
}

// Ein Team-Agent läuft als Plugin-Agent (design:scout), als lokaler Agent (motion-builder)
// oder als general-purpose, dem der Prompt die Rolle gibt („Du bist der Agent design:scout“).
const memberOf = (spawn: { subagentType: string; description: string; prompt: string }) =>
  memberIn(spawn.subagentType, AGENT_TYPE) ??
  (/^(general-purpose|claude)$/.test(spawn.subagentType)
    ? memberIn(spawn.description, ROLE_NAME) ?? memberIn(spawn.prompt, ROLE_INTRO) ?? memberIn(spawn.prompt, ROLE_FILE)
    : undefined)

// Dieselbe Rolle kann mehrfach parallel laufen (z. B. Sammler): fertig erst, wenn alle fertig sind.
const statusOf = (all: Runs, team: string, id: string): AgentStatus => {
  const own = Object.values(all).filter(run => run.team === team && run.id === id)
  if (own.length === 0) {
    return 'wartet'
  }
  return own.some(run => !run.isDone) ? 'arbeitet' : 'fertig'
}

const MOTION: Record<AgentStatus, string> = {
  wartet:
    '<animateTransform attributeName="transform" type="translate" values="0 0;0 -1;0 0" dur="2.4s" repeatCount="indefinite"/>',
  arbeitet:
    '<animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0;0 -1;0 0" keyTimes="0;0.3;0.5;0.7;1" dur="0.6s" repeatCount="indefinite"/>',
  fertig:
    '<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0;0 0" keyTimes="0;0.15;0.3;1" dur="3s" repeatCount="indefinite"/>',
}

const toolMotion = (sprite: Sprite, status: AgentStatus) => {
  const [px, py] = sprite.pivot
  if (sprite.anim === 'float') {
    const dur = status === 'arbeitet' ? '0.8s' : '2.4s'
    return `<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="${dur}" repeatCount="indefinite"/>`
  }
  if (status !== 'arbeitet') {
    return ''
  }
  const swing = sprite.anim === 'clap' ? `0 ${px} ${py};-30 ${px} ${py};0 ${px} ${py}` : `-15 ${px} ${py};20 ${px} ${py};-15 ${px} ${py}`
  return `<animateTransform attributeName="transform" type="rotate" values="${swing}" dur="0.5s" repeatCount="indefinite"/>`
}

const figureSvg = (sprite: Sprite, status: AgentStatus, phase: number) => {
  const height = sprite.h + BOB_PADDING
  const opacity = status === 'wartet' ? '0.55' : '1'
  const motion = MOTION[status].replace('repeatCount', `begin="-${phase}s" repeatCount`)
  const tool = `<g>${toolMotion(sprite, status)}${sprite.tool}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${-BOB_PADDING} ${sprite.w} ${height}" shape-rendering="crispEdges"><g opacity="${opacity}">${motion}${sprite.body}${tool}</g></svg>`
}

async function show($: EngineInterface, team: string) {
  await update($, activeTeam, () => team)
  await update($, isShown, () => true)
}

// Neuer Durchgang: Fertige zurück auf „wartet“, Laufende bleiben.
async function startRound($: EngineInterface, team: string) {
  await update($, runs, all => Object.fromEntries(Object.entries(all).filter(([, run]) => !run.isDone)))
  await show($, team)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'agents-leiste', description: 'Agent-Leiste des aktiven Teams ein- oder ausblenden' })

    return next(e)
  })

  on('command.run', { command: 'agents-leiste' }, async $ => {
    const wasShown = await read($, isShown)
    await update($, isShown, () => !wasShown)

    return { text: wasShown ? 'Agent-Leiste ausgeblendet.' : 'Agent-Leiste eingeblendet.' }
  })

  on('skill.prompt', async ($, e, next) => {
    const team = teamOfSkill(e.skill)
    if (team) {
      await startRound($, team)
    }

    return next(e)
  })

  // Zweiter Auslöser: ein anderes Plugin kann skill.prompt schlucken.
  on('tool.call', { tool: 'Skill' }, async ($, e, next) => {
    const team = teamOfSkill(e.skill)
    if (team && (await read($, activeTeam)) !== team) {
      await startRound($, team)
    }

    return next(e)
  })

  // Ohne installiertes Plugin startet ein Team damit, dass sein SKILL.md gelesen wird.
  on('tool.call', { tool: 'Read' }, async ($, e, next) => {
    const team = TEAM_SKILL_FILE.exec(e.file_path)?.[1]
    if (team && (await read($, activeTeam)) !== team) {
      await startRound($, team)
    }

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    const named = teamOfText(e.text)
    if (named) {
      await show($, named)
    } else if (MOTION_WORDS.test(e.text) && ['', 'motion'].includes(await read($, activeTeam))) {
      await show($, 'motion')
    }

    return next(e)
  })

  on('agent.spawn', async ($, e, next) => {
    const member = memberOf(e)
    const started = await next(e)
    const agentId = started.deny === undefined ? started.agentId : undefined

    if (member && agentId) {
      await update($, runs, all => ({ ...all, [agentId]: { ...member, isDone: false } }))
      await show($, member.team)
    }

    return started
  })

  on('agent.report', async ($, e, next) => {
    await update($, runs, all => {
      const run = all[e.agentId]
      return run ? { ...all, [e.agentId]: { ...run, isDone: true } } : all
    })

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const key = await read($, activeTeam)
    const team = key ? TEAMS[key] : undefined
    if (!team || !(await read($, isShown))) {
      return next(e)
    }

    const all = await read($, runs)
    const ui = $.ui.resolve(e)
    const { Box, Text, Button } = ui
    const Svg = 'Svg' in ui ? ui.Svg : undefined

    const figure = (member: Member, index: number) => {
      const status: AgentStatus = statusOf(all, key, member.id)
      const sprite = SPRITES[member.sprite]
      if (!sprite) {
        return null
      }
      const width = Math.round((FIGURE_HEIGHT * sprite.w) / (sprite.h + BOB_PADDING))
      return (
        <Box key={member.id} flexDirection="column" alignItems="center">
          {Svg ? (
            <Svg source={figureSvg(sprite, status, index * 0.37)} alt={`${member.label} ${status}`} width={width} height={FIGURE_HEIGHT} />
          ) : null}
          <Text size="caption" mono={false} weight={status === 'arbeitet' ? 'semibold' : 'regular'}>
            {member.label}
          </Text>
          <Text size="caption" mono={false} dimColor>
            {status === 'fertig' ? 'fertig ✓' : status}
          </Text>
        </Box>
      )
    }
    const groups = [team.members.slice(0, 3), team.members.slice(3)].filter(group => group.length > 0)
    return (
      <Box flexDirection="row" alignItems="flex-start" gap="sm">
        <Text size="caption" mono={false} weight="semibold">
          {team.title}
        </Text>
        <Box flexDirection="row" flexWrap="wrap" flexGrow={1} rowGap="md" columnGap="lg">
          {groups.map((group, groupIndex) => (
            <Box key={`group-${groupIndex}`} flexDirection="row" flexGrow={1} justifyContent="space-around" gap="lg">
              {group.map((member, index) => figure(member, groupIndex * 3 + index))}
            </Box>
          ))}
        </Box>
        <Button key="hide" label="×" onPress={() => update($, isShown, () => false)} />
      </Box>
    )
  })
}
