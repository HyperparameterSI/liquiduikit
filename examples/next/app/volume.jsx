"use client"
import { Slider } from "@liquiduikit/react"
import { useState } from "react"
export function Volume() {
  const [volume, setVolume] = useState(60)
  return (
    <form id="volume" onReset={() => setVolume(60)}>
      <label>
        Volume {volume}
        <br />
        <Slider value={volume} onValueChange={setVolume} />
      </label>
    </form>
  )
}
