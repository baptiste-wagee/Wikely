import { useState } from 'react'

function App() {
  const [recherche, setRecherche] = useState("")
    const [intro, setIntro] = useState("")
    const []

    async function lancerRecherche() {
        const reponse = await fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${recherche}`)
        const data = await reponse.json()
        setIntro(data.extract)

        console.log(data)
    }
  return (
      <div>
        <h1>Wikely</h1>
        <input
            type="text"
            placeholder="Rechercher"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
        />
        <br/>
        <button onClick={lancerRecherche}>Rechercher</button>
        <p>Tu cherches : {recherche}</p>
          <p>Description : {intro}</p>
      </div>
  )
}

export default App