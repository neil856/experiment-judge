import type { Metadata } from 'next'
import { ToolPage } from '@/components/data/tool-page'
import { ExperimentWorkspace } from '@/components/data/experiment-workspace'
export const metadata: Metadata = { title: 'Experiment Judge', description: 'Upload real user-level outcomes, check experiment integrity, and understand conversion differences with measured uncertainty.' }
export default function Page() { return <ToolPage number="03" title="Experiment" accent="Judge." description="Upload real user-level outcomes, check experiment integrity, and understand conversion differences with measured uncertainty."><ExperimentWorkspace /></ToolPage> }
