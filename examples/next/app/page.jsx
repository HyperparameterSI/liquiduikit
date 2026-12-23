import { Card, Button } from "@liquiduikit/react"
import { Volume } from "./volume"

export default function Page() {
  return (
    <main
      style={{
        display: "grid",
        placeItems: "center",
        height: "100vh",
        fontFamily: "system-ui",
        color: "white",
        background: "linear-gradient(125deg,#1564e0,#784dc9 48%,#f2786d)",
      }}
    >
      <Card
        title="Liquid UI"
        footer={
          <Button type="reset" form="volume">
            Reset
          </Button>
        }
      >
        <Volume />
      </Card>
    </main>
  )
}
