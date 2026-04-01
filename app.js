
import { useState } from "react";

const drills = {
  oppvarming: {
    barn: ["Lek med ball og kast/mottak i par"],
    ungdom: ["Jogging + dynamisk oppvarming + kast"],
    voksen: ["Mobilitet + jogg + keeperbevegelser"]
  },
  reaksjon: {
    barn: ["Enkle skudd fra kort avstand"],
    ungdom: ["Skudd fra 5–10 meter"],
    voksen: ["Hurtige avslutninger med korte pauser"]
  },
  eksplosivitet: {
    barn: ["Små hopp + redning"],
    ungdom: ["Sidehopp + skudd"],
    voksen: ["Eksplosive sideforflytninger"]
  },
  feltarbeid: {
    barn: ["Høye baller uten press"],
    ungdom: ["Innlegg med moderat press"],
    voksen: ["Innlegg med press og dueller"]
  },
  enMotEn: {
    barn: ["Rolige 1v1 situasjoner"],
    ungdom: ["1v1 med tempo"],
    voksen: ["Realistiske 1v1 i høyt tempo"]
  },
  igangsetting: {
    barn: ["Kast langs bakken"],
    ungdom: ["Kast og utspark"],
    voksen: ["Igangsetting under press"]
  }
};

export default function App() {
  
  const [age, setAge] = useState("");
  const [level, setLevel] = useState("Nybegynner");
  const [duration, setDuration] = useState(60);
  const [session, setSession] = useState(null);

  const getAgeGroup = () => {
    const a = parseInt(age);
    if (a <= 10) return "barn";
    if (a <= 15) return "ungdom";
    return "voksen";
  };

  const generateSession = () => {
    const group = getAgeGroup();

    let plan = [];

    if (duration == 60) {
      plan = [
        { name: "Oppvarming", time: 10, text: drills.oppvarming[group][0] },
        { name: "Reaksjon", time: 15, text: drills.reaksjon[group][0] },
        { name: "1 mot 1", time: 10, text: drills.enMotEn[group][0] },
        { name: "Igangsetting", time: 10, text: drills.igangsetting[group][0] }
      ];
    }

    if (duration == 75) {
      plan = [
        { name: "Oppvarming", time: 10, text: drills.oppvarming[group][0] },
        { name: "Reaksjon", time: 15, text: drills.reaksjon[group][0] },
        { name: "Eksplosivitet", time: 10, text: drills.eksplosivitet[group][0] },
        { name: "Feltarbeid", time: 15, text: drills.feltarbeid[group][0] },
        { name: "Igangsetting", time: 10, text: drills.igangsetting[group][0] }
      ];
    }

    if (duration == 90) {
      plan = [
        { name: "Oppvarming", time: 10, text: drills.oppvarming[group][0] },
        { name: "Reaksjon", time: 15, text: drills.reaksjon[group][0] },
        { name: "Eksplosivitet", time: 10, text: drills.eksplosivitet[group][0] },
        { name: "Feltarbeid", time: 20, text: drills.feltarbeid[group][0] },
        { name: "1 mot 1", time: 15, text: drills.enMotEn[group][0] },
        { name: "Igangsetting", time: 10, text: drills.igangsetting[group][0] }
      ];
    }

    setSession(plan);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">⚽ Keepertreningsapp</h1>

      <div className="bg-white p-4 rounded-2xl shadow mb-4">
        
        <input className="border p-2 w-full mb-2" placeholder="Alder" value={age} onChange={(e) => setAge(e.target.value)} />

        <select className="border p-2 w-full mb-2" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>Nybegynner</option>
          <option>Viderekommen</option>
          <option>Avansert</option>
        </select>

        <select className="border p-2 w-full mb-2" value={duration} onChange={(e) => setDuration(e.target.value)}>
          <option value={60}>60 min</option>
          <option value={75}>75 min</option>
          <option value={90}>90 min</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-2 rounded-xl w-full" onClick={generateSession}>
          Generer smart økt
        </button>
      </div>

      {session && (
        <div className="bg-gray-100 p-4 rounded-2xl">
          <h2 className="text-xl font-semibold mb-2">Keeperøkt</h2>
          <p><strong>Alder:</strong> {age}</p>
          <p><strong>Nivå:</strong> {level}</p>
          <p><strong>Varighet:</strong> {duration} min</p>
}
