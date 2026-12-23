import { expect, test } from 'claude-code/testing'

const BAND = { plugin: 'team-core', component: 'AbovePrompt', surface: 'desktop', props: {} } as const

const spawnOf = (id: string, subagentType: string, description: string, prompt: string) =>
  ({ tool_use_id: id, subagentType, description, prompt, provider: { plugin: 'engine', tier: 'core' } }) as never

const reportOf = (agentId: string, subagentType: string) =>
  ({ agentId, subagentType, status: 'completed', text: 'ok', provider: { plugin: 'engine', tier: 'core' } }) as never

const engine = (on: any) => {
  on('agent.spawn', (_: unknown, e: any) => ({ model: 'm', agentId: e.tool_use_id }))
  on('agent.report', (_: unknown, e: any) => ({ text: e.text }))
  on('prompt.submit', (_: unknown, e: any) => ({ text: e.text }))
  on('tool.call', () => ({ result: {} }))
  on('ui.render', ($: any, e: any) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })
}

const words = async ($: any) => {
  const ui = await $.ui.mount(BAND as never)
  const all = (await ui.findAll({ type: 'Text' })).map((text: any) => text.text)
  await ui.unmount()
  return all as string[]
}
const statusOf = (all: string[], label: string) => all[all.indexOf(label) + 1]

const CASES = [
  ['general-purpose', 'design:kritiker Runde 1', 'Prüfe das Plakat', 'Design', 'Kritiker'],
  ['general-purpose', 'Design scout for benchmark', 'x\nDu bist der Agent design:scout. Danach design:briefer.', 'Design', 'Scout'],
  ['general-purpose', 'Testlauf', 'Du bist der Agent **design:art-director** des Teams', 'Design', 'Art Director'],
  ['general-purpose', 'Texte', 'Lies /x/plugins/content/agents/texter.md', 'Content', 'Texter'],
  ['build:web-entwickler', 'x', 'x', 'Build', 'Web-Dev'],
  ['research:sammler', 'x', 'x', 'Research', 'Sammler'],
  ['motion-builder', 'x', 'x', 'Motion', 'Builder'],
  ['insy-queries', 'x', 'x', 'INSY', 'Queries'],
] as const

for (const [type, description, prompt, title, label] of CASES) {
  test(`${type} / ${description}: ${title} zeigt ${label}`, async ($, on) => {
    engine(on)
    await $.agent.spawn(spawnOf('a1', type, description, prompt))
    const working = await words($)
    expect(working[0]).toBe(title)
    expect(statusOf(working, label)).toBe('arbeitet')
    await $.agent.report(reportOf('a1', type))
    expect(statusOf(await words($), label)).toBe('fertig ✓')
  })
}

test('parallele Sammler: fertig erst nach dem letzten', async ($, on) => {
  engine(on)
  await $.agent.spawn(spawnOf('a1', 'research:sammler', 'x', 'x'))
  await $.agent.spawn(spawnOf('a2', 'research:sammler', 'x', 'x'))
  await $.agent.report(reportOf('a1', 'research:sammler'))
  expect(statusOf(await words($), 'Sammler')).toBe('arbeitet')
  await $.agent.report(reportOf('a2', 'research:sammler'))
  expect(statusOf(await words($), 'Sammler')).toBe('fertig ✓')
})

test('normaler Agent zeigt keine Leiste', async ($, on) => {
  engine(on)
  await $.agent.spawn(spawnOf('a1', 'general-purpose', 'Sicherheitsaudit wrrap', 'Read-only security audit'))
  expect(await words($)).toEqual(['engine'])
})

test('Teamname in der Nachricht zeigt das Team', async ($, on) => {
  engine(on)
  await $.prompt.submit({ text: 'Mach das bitte mit dem Grafik-Team' } as never)
  expect((await words($))[0]).toBe('Design')
})
