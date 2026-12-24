"use client"

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ForwardedRef,
} from "react"
import { Glass, GlassProvider, useFinish, type Material } from "./glass.js"
import { Button, IconButton, Slider } from "./controls.js"
import { clamp, cx, type Style } from "./utils.js"

type PlayerProps<T extends "audio" | "video"> = Omit<
  ComponentPropsWithoutRef<T>,
  "controls" | "src"
> & {
  src: string
  finish?: Material["finish"]
}
export type VideoPlayerProps = PlayerProps<"video">
export type AudioPlayerProps = PlayerProps<"audio"> & {
  artist?: string
  cover?: string
  /** Peak amplitudes, 0–1, at evenly spaced positions across the track. */
  waveform?: readonly number[]
}

function clock(seconds: number) {
  const n = Math.floor(seconds)
  const two = (v: number) => String(v).padStart(2, "0")
  return (
    (n >= 3600 ? Math.floor(n / 3600) + ":" + two(Math.floor(n / 60) % 60) : Math.floor(n / 60)) +
    ":" +
    two(n % 60)
  )
}

const icons = {
  play: (
    <path
      fill="currentColor"
      stroke="none"
      d="M6 4.8a1.8 1.8 0 0 1 2.73-1.54l12 7.2a1.8 1.8 0 0 1 0 3.08l-12 7.2A1.8 1.8 0 0 1 6 19.2Z"
    />
  ),
  pause: (
    <path
      fill="currentColor"
      stroke="none"
      d="M5 5q0-1.5 1.5-1.5h2Q10 3.5 10 5v14q0 1.5-1.5 1.5h-2Q5 20.5 5 19Zm9 0q0-1.5 1.5-1.5h2Q19 3.5 19 5v14q0 1.5-1.5 1.5h-2Q14 20.5 14 19Z"
    />
  ),
  sound: <path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM15.5 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />,
  mute: <path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM16 9l6 6m0-6-6 6" />,
  expand: <path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5" />,
  shrink: <path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5" />,
  repeat: <path d="m15 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h11M9 22l-4-4 4-4m12-1v1a4 4 0 0 1-4 4H6" />,
  cc: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 10a2.6 2.6 0 1 0 0 4m7-4a2.6 2.6 0 1 0 0 4" />
    </>
  ),
  back: <path d="M12 1 8 4.5 12 8M8 4.5h5a8.6 8.6 0 1 1-9.5 6" />,
  next: <path d="m12 1 4 3.5L12 8m4-3.5h-5a8.6 8.6 0 1 0 9.5 6" />,
  music: (
    <path d="M10 17V6l11-3v12M10 10l11-3M10 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0m11-2a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0" />
  ),
}
function Glyph({ name }: { name: keyof typeof icons }) {
  const skip = name === "back" || name === "next"
  return (
    <svg
      width={skip ? 26 : 20}
      height={skip ? 26 : 20}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
      {skip && (
        <path
          strokeWidth="1.35"
          d="m8.1 12.1 1.5-1.2v5.2m5.9-3.4v1.6a1.7 1.7 0 0 1-3.4 0v-1.6a1.7 1.7 0 0 1 3.4 0Z"
        />
      )}
    </svg>
  )
}

// The element remains the source of truth, including changes from the OS or a forwarded ref.
function useMedia<T extends HTMLMediaElement>(ref: ForwardedRef<T>, src: string, lang?: string) {
  const el = useRef<T>(null)
  useImperativeHandle(ref, () => el.current!, [])
  const [state, setState] = useState({
    playing: false,
    time: 0,
    duration: 0,
    speed: 1,
    volume: 1,
    loop: false,
    failed: false,
    pending: false,
    captions: undefined as TextTrack | undefined,
    showing: false,
  })
  const [blocked, setBlocked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)
  const [choosing, setChoosing] = useState(false)
  const t = (en: string, zh: string) => (lang?.startsWith("zh") ? zh : en)
  useEffect(() => {
    const node = el.current!
    const container = node.parentElement!
    setBlocked(false)
    setChoosing(false)
    function sync() {
      const captions = Array.from(node.textTracks).find(
        (track) => track.kind === "captions" || track.kind === "subtitles",
      )
      const playing = !node.paused && !node.ended
      if (playing) setBlocked(false)
      setState({
        playing,
        time: node.currentTime || 0,
        duration: node.duration || 0,
        speed: node.playbackRate,
        volume: node.muted ? 0 : node.volume,
        loop: node.loop,
        failed: !!node.error,
        pending: playing && node.readyState < 3,
        captions,
        showing: captions?.mode === "showing",
      })
    }
    const events =
      "loadedmetadata durationchange timeupdate play pause ended volumechange ratechange waiting playing canplay seeking seeked error emptied".split(
        " ",
      )
    const tracks = ["addtrack", "removetrack", "change"]
    const fullscreen = () => setExpanded(document.fullscreenElement === container)
    setCanExpand(!!document.fullscreenEnabled || "webkitEnterFullscreen" in node)
    document.addEventListener("fullscreenchange", fullscreen)
    events.forEach((e) => node.addEventListener(e, sync))
    tracks.forEach((e) => node.textTracks.addEventListener(e, sync))
    sync()
    return () => {
      document.removeEventListener("fullscreenchange", fullscreen)
      events.forEach((e) => node.removeEventListener(e, sync))
      tracks.forEach((e) => node.textTracks.removeEventListener(e, sync))
    }
  }, [src])
  async function toggle() {
    const node = el.current!
    if (!node.paused && !node.error) return node.pause()
    if (node.error) node.load()
    try {
      await node.play()
    } catch (error) {
      if ((error as Error).name !== "AbortError") setBlocked(true)
    }
  }
  function seek(time: number) {
    const node = el.current!
    if (!Number.isFinite(node.duration)) return
    node.currentTime = clamp(time, 0, node.duration)
    const position = node.currentTime
    setState((prev) => ({ ...prev, time: position }))
  }
  const message = state.failed
    ? t("Media unavailable. Retry", "加载失败，点击重试")
    : blocked
      ? t("Playback blocked. Retry", "无法播放，点击重试")
      : ""
  return {
    ...state,
    el,
    t,
    toggle,
    seek,
    skip: (seconds: number) => seek(el.current!.currentTime + seconds),
    choosing,
    setChoosing,
    expanded,
    canExpand,
    message,
    playLabel: state.playing ? t("Pause", "暂停") : t("Play", "播放"),
    repeat() {
      const node = el.current!
      node.loop = !node.loop
      setState((prev) => ({ ...prev, loop: node.loop }))
    },
    async fullscreen() {
      const node = el.current! as HTMLMediaElement & { webkitEnterFullscreen?: () => void }
      try {
        if (expanded) await document.exitFullscreen()
        else if (document.fullscreenEnabled) await node.parentElement!.requestFullscreen()
        else node.webkitEnterFullscreen?.()
      } catch {
        setCanExpand(false)
      }
    },
  }
}

type Player = ReturnType<typeof useMedia>

function Speed({ p }: { p: Player }) {
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  function close() {
    p.setChoosing(false)
    button.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!p.choosing) return
    const outside = (e: Event) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node))
        p.setChoosing(false)
    }
    menu.current
      ?.querySelector<HTMLButtonElement>("button[aria-pressed=true]")
      ?.focus({ preventScroll: true })
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    return () => {
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
    }
  }, [p.choosing, p.setChoosing])
  const label = p.t("Playback speed", "播放速度")
  return (
    <>
      <Button
        ref={button}
        className="lg-rate"
        variant="ghost"
        aria-label={label + " " + p.speed + "×"}
        aria-expanded={p.choosing}
        onClick={() => p.setChoosing(!p.choosing)}
      >
        {p.speed}×
      </Button>
      {p.choosing && (
        <Glass
          ref={menu}
          className="lg-rates"
          role="group"
          aria-label={label}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation()
              close()
            }
          }}
        >
          {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
            <Button
              variant="ghost"
              key={rate}
              aria-pressed={p.speed === rate}
              onClick={() => {
                p.el.current!.playbackRate = rate
                close()
              }}
            >
              {rate}×
            </Button>
          ))}
        </Glass>
      )}
    </>
  )
}

function Sound({ p }: { p: Player }) {
  return (
    <div className="lg-sound">
      <IconButton
        variant="ghost"
        aria-label={p.volume ? p.t("Mute", "静音") : p.t("Unmute", "取消静音")}
        onClick={() => {
          const node = p.el.current!
          node.muted = p.volume > 0
          if (!node.volume) node.volume = 1
        }}
      >
        <Glyph name={p.volume ? "sound" : "mute"} />
      </IconButton>
      <Slider
        aria-label={p.t("Sound level", "音量")}
        max={1}
        step={0.01}
        value={p.volume}
        aria-valuetext={Math.round(p.volume * 100) + "%"}
        onValueChange={(v) => {
          const node = p.el.current!
          node.muted = false
          node.volume = v
        }}
      />
    </div>
  )
}

function Timeline({ p, waveform }: { p: Player; waveform?: readonly number[] }) {
  const duration = Number.isFinite(p.duration) ? p.duration : 0
  const ratio = duration ? clamp(p.time / duration) : 0
  return (
    <div className={cx("lg-timeline", !!waveform?.length && "lg-wave")}>
      {!!waveform?.length && (
        <div
          aria-hidden="true"
          className="lg-peaks"
          style={{ "--lg-played": ratio * 100 + "%" } as Style}
        >
          {waveform.map((peak, i) => (
            <i key={i} style={{ height: Math.max(9, clamp(peak) * 100) + "%" }} />
          ))}
        </div>
      )}
      <Slider
        aria-label={p.t("Seek", "播放进度")}
        max={duration || 1}
        step="any"
        disabled={!duration}
        value={p.time}
        aria-valuetext={clock(p.time)}
        onValueChange={p.seek}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault()
            p.skip(e.key === "ArrowRight" ? 5 : -5)
          }
        }}
      />
    </div>
  )
}

function Time({ p }: { p: Player }) {
  return (
    <div className="lg-times">
      <span>{clock(p.time)}</span>
      <span>
        {p.duration === Infinity ? p.t("LIVE", "直播") : p.duration ? clock(p.duration) : "–:––"}
      </span>
    </div>
  )
}

export const AudioPlayer = forwardRef<HTMLAudioElement, AudioPlayerProps>(function AudioPlayer(
  {
    src,
    finish,
    title,
    artist,
    cover,
    waveform,
    style,
    className,
    lang,
    preload = "metadata",
    ...props
  },
  ref,
) {
  const p = useMedia(ref, src, lang)
  const name = title || p.t("Audio", "音频")
  return (
    <GlassProvider finish={useFinish(finish)}>
      <Glass
        className={cx("lg-media lg-audio", className)}
        style={style}
        role="group"
        aria-label={name}
        lang={lang}
        data-playing={p.playing}
      >
        <audio {...props} ref={p.el} src={src} preload={preload} controls={false} />
        <div className="lg-track-info">
          <div className="lg-cover">
            {cover ? <img src={cover} alt="" /> : <Glyph name="music" />}
          </div>
          <div>
            <strong title={name}>{name}</strong>
            {artist && <span title={artist}>{artist}</span>}
          </div>
          <div className="lg-equalizer" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        {p.message ? (
          <button type="button" className="lg-media-error" onClick={p.toggle}>
            {p.message}
          </button>
        ) : (
          <Timeline p={p} waveform={waveform} />
        )}
        <Time p={p} />
        <div className="lg-transport">
          <IconButton
            variant="ghost"
            aria-label={p.t("Repeat", "单曲循环")}
            aria-pressed={p.loop}
            onClick={p.repeat}
          >
            <Glyph name="repeat" />
          </IconButton>
          <IconButton
            variant="ghost"
            aria-label={p.t("Back 10 seconds", "后退 10 秒")}
            disabled={!p.duration || !Number.isFinite(p.duration)}
            onClick={() => p.skip(-10)}
          >
            <Glyph name="back" />
          </IconButton>
          <IconButton className="lg-media-play" aria-label={p.playLabel} onClick={p.toggle}>
            {p.pending ? (
              <span className="lg-spinner" />
            ) : (
              <Glyph name={p.playing ? "pause" : "play"} />
            )}
          </IconButton>
          <IconButton
            variant="ghost"
            aria-label={p.t("Forward 10 seconds", "前进 10 秒")}
            disabled={!p.duration || !Number.isFinite(p.duration)}
            onClick={() => p.skip(10)}
          >
            <Glyph name="next" />
          </IconButton>
          <Speed p={p} />
        </div>
        <Sound p={p} />
      </Glass>
    </GlassProvider>
  )
})

export const VideoPlayer = forwardRef<HTMLVideoElement, VideoPlayerProps>(function VideoPlayer(
  {
    src,
    finish,
    title,
    style,
    className,
    lang,
    preload = "metadata",
    playsInline = true,
    onClick,
    ...props
  },
  ref,
) {
  const p = useMedia(ref, src, lang)
  const [idle, setIdle] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  function wake() {
    clearTimeout(timer.current)
    setIdle(false)
    if (p.playing && !p.choosing && !p.pending)
      timer.current = setTimeout(() => setIdle(true), 2600)
  }
  useEffect(() => {
    wake()
    return () => clearTimeout(timer.current)
  }, [p.playing, p.choosing, p.pending])
  const hidden = p.playing && idle && !p.choosing && !p.pending
  return (
    <GlassProvider finish={useFinish(finish)}>
      <div
        className={cx("lg-surface lg-media lg-video", className)}
        style={style}
        role="group"
        aria-label={title || p.t("Video", "视频")}
        lang={lang}
        data-idle={hidden}
        onPointerMove={wake}
        onFocus={wake}
        onKeyDown={wake}
        onPointerDown={wake}
      >
        <video
          {...props}
          ref={p.el}
          src={src}
          controls={false}
          data-poster={!!props.poster && !p.time && !p.playing}
          playsInline={playsInline}
          preload={preload}
          onClick={(e) => {
            onClick?.(e)
            if (
              !e.defaultPrevented &&
              !p.choosing &&
              (!p.playing || (e.nativeEvent as PointerEvent).pointerType !== "touch")
            )
              void p.toggle()
          }}
        />
        {!p.playing && !p.time && title && <strong className="lg-video-name">{title}</strong>}
        {p.message ? (
          <button type="button" className="lg-media-error" onClick={p.toggle}>
            {p.message}
          </button>
        ) : (
          (!p.playing || p.pending) && (
            <IconButton
              className="lg-media-play"
              aria-label={p.pending ? p.playLabel : p.t("Play video", "播放视频")}
              onClick={p.toggle}
            >
              {p.pending ? <span className="lg-spinner" /> : <Glyph name="play" />}
            </IconButton>
          )
        )}
        <Glass className="lg-video-bar">
          <Timeline p={p} />
          <div className="lg-transport">
            <IconButton variant="ghost" aria-label={p.playLabel} onClick={p.toggle}>
              <Glyph name={p.playing ? "pause" : "play"} />
            </IconButton>
            <Sound p={p} />
            <Time p={p} />
            <Speed p={p} />
            {p.captions && (
              <IconButton
                variant="ghost"
                aria-label={p.t("Captions", "字幕")}
                aria-pressed={p.showing}
                onClick={() => {
                  p.captions!.mode = p.showing ? "disabled" : "showing"
                }}
              >
                <Glyph name="cc" />
              </IconButton>
            )}
            {p.canExpand && (
              <IconButton
                variant="ghost"
                aria-label={
                  p.expanded ? p.t("Exit fullscreen", "退出全屏") : p.t("Fullscreen", "全屏")
                }
                onClick={p.fullscreen}
              >
                <Glyph name={p.expanded ? "shrink" : "expand"} />
              </IconButton>
            )}
          </div>
        </Glass>
      </div>
    </GlassProvider>
  )
})
