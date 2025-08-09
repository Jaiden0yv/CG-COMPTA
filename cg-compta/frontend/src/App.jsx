import React, {useState} from 'react'

export default function App(){
  const [name, setName] = useState('CG COMPTA Demo')
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <header className="p-4 bg-white shadow">{name}</header>
      <main className="p-6">
        <h1 className="text-xl font-bold">Bienvenue sur CG COMPTA</h1>
        <p>Demo locale — suivez le README pour déployer.</p>
      </main>
    </div>
  )
}
