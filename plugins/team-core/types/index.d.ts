export type AgentStatus = 'wartet' | 'arbeitet' | 'fertig'
// Schlüssel ist die agentId des gestarteten Agents.
export type Runs = Record<string, { team: string; id: string; isDone: boolean }>

declare module 'claude-code' {
  interface PluginState {
    'team-core': { isShown: boolean; activeTeam: string; runs: Runs }
  }
}
