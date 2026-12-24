import { AreaChart, GlassProvider, PieChart } from "@liquiduikit/react"

export default function Charts() {
  return (
    <main
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        alignContent: "center",
        gap: 20,
        minHeight: "100svh",
        padding: "0 6vw",
        colorScheme: "dark",
        color: "white",
        background: "linear-gradient(125deg, #154399, #5742a8 55%, #be5375)",
        fontFamily: "system-ui",
      }}
    >
      <GlassProvider finish="clear">
        <AreaChart
          title="Orders"
          labels={["Mon", "Tue", "Wed", "Thu", "Fri"]}
          series={[
            { label: "Shop", values: [78, 190, 147, 216, 251] },
            { label: "Web", values: [53, 125, 84, 107, 166] },
          ]}
        />
        <PieChart
          title="Weekly split"
          centerLabel="Orders"
          data={[
            { label: "Shop", value: 882 },
            { label: "Web", value: 535 },
          ]}
        />
      </GlassProvider>
    </main>
  )
}
