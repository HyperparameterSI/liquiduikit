import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import { KitGallery, Showcase } from "./showcase"

function isFrosted() {
  return (
    location.pathname.replace(/\/$/, "") === "/kit/frosted" ||
    new URLSearchParams(location.search).get("finish") === "frosted"
  )
}

function KitPreview() {
  const [frosted, setFrosted] = useState(isFrosted)
  useEffect(() => {
    const restore = () => setFrosted(isFrosted())
    window.addEventListener("popstate", restore)
    return () => window.removeEventListener("popstate", restore)
  }, [])
  function switchFinish() {
    const url = new URL(location.href)
    url.pathname = frosted ? "/kit" : "/kit/frosted"
    url.searchParams.delete("finish")
    history.pushState(null, "", url)
    setFrosted(!frosted)
  }
  return <KitGallery frosted={frosted} switchFinish={switchFinish} />
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/^\/kit(?:\/frosted)?\/?$/.test(location.pathname) ? <KitPreview /> : <Showcase />}
  </StrictMode>,
)
