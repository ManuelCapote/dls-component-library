import { Accordion } from './components/Accordion/Accordion'

const sampleItems = [
  { title: 'Sample Panel 1', content: 'Content for sample panel 1' },
  { title: 'Sample Panel 2', content: 'Content for sample panel 2' },
  { title: 'Sample Panel 3', content: 'Content for sample panel 3' }
]

function App() {
  return (
    <main style={{ maxWidth: '640px', margin: `2rem auto`, fontFamily: 'system-ui' }}>
      <h1>DLS Component Library</h1>

      <h2>Accordion - Multiple Expanded (default)</h2>
      <Accordion items={sampleItems} />
      
      <h2 style={{ marginTop: '2rem'}}>Accordion - Single Expanded</h2>
      <Accordion items={sampleItems} shouldAllowMultipleExpanded={false} />
    </main>
  )
}

export default App