"use client";

import { useEffect, useRef } from "react";

const PIXEL = 10;
const W = 16;
const H = 20;

type ColorMap = Record<string, string>;

const C: ColorMap = {
  ".": "#E8C4A0",
  "#": "#3D405B",
  "O": "#E07A5F",
  "@": "#1a1a1a",
  "~": "#F4D03F",
  "*": "#FFFFFF",
  "-": "#81B29A",
  "+": "#6B6B6B",
  "!": "#E8C4A0",
  "^": "#00FF88",
};

const idle: string[] = [
  "0000..####..0000",
  "000.########.000",
  "000.#..**..#.000",
  "000..........000",
  "000...****...000",
  "000..........000",
  "00.OOOOOOOOOO.00",
  "0.OOOOOOOOOOOO.0",
  "0.OOOOOOOOOOOO.0",
  "0...OO....OO...0",
  "0...OO....OO...0",
  "0....OOOOOO....0",
  "0..............0",
  "0....------....0",
  "00..-++++++-..00",
  "00..-++..++-..00",
  "00..-++++++-..00",
  "0000.------.0000",
  "0000000000000000",
  "0000000000000000",
];

const leftType: string[] = [
  "0000..####..0000",
  "000.########.000",
  "000.#..**..#.000",
  "000..........000",
  "000...****...000",
  "000..........000",
  "00.OOOOOOOOOO.00",
  "0.OOOOOOOOOOOO.0",
  "0.OOOOOOOOOOOO.0",
  "0.!!OO....OO...0",
  "0.!!OO....OO...0",
  "0....OOOOOO....0",
  "0..!!..........0",
  "0....------....0",
  "0!.-++++++-...00",
  "00!.-++..++-..00",
  "00..-++++++-..00",
  "0000.------.0000",
  "0000000000000000",
  "0000000000000000",
];

const rightType: string[] = [
  "0000..####..0000",
  "000.########.000",
  "000.#..**..#.000",
  "000..........000",
  "000...****...000",
  "000..........000",
  "00.OOOOOOOOOO.00",
  "0.OOOOOOOOOOOO.0",
  "0.OOOOOOOOOOOO.0",
  "0...OO....OO!!.0",
  "0...OO....OO!!.0",
  "0....OOOOOO....0",
  "0..........!!..0",
  "0....------....0",
  "00..-++++++-!..0",
  "00..-++..++-!..0",
  "00..-++++++-..00",
  "0000.------.0000",
  "0000000000000000",
  "0000000000000000",
];

const blinkEyes: string[] = [
  "0000..####..0000",
  "000.########.000",
  "000.########.000",
  "000..........000",
  "000...****...000",
  "000..........000",
  "00.OOOOOOOOOO.00",
  "0.OOOOOOOOOOOO.0",
  "0.OOOOOOOOOOOO.0",
  "0...OO....OO...0",
  "0...OO....OO...0",
  "0....OOOOOO....0",
  "0..............0",
  "0....------....0",
  "00..-++++++-..00",
  "00..-++..++-..00",
  "00..-++++++-..00",
  "0000.------.0000",
  "0000000000000000",
  "0000000000000000",
];

const frames = [idle, leftType, idle, rightType, idle, blinkEyes];

function renderFrame(frame: string[]): string {
  let html = "";
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const ch = frame[y][x];
      const color = C[ch];
      if (color) {
        html += `<div style="position:absolute;left:${x * PIXEL}px;top:${y * PIXEL}px;width:${PIXEL}px;height:${PIXEL}px;background:${color};image-rendering:pixelated"></div>`;
      }
    }
  }
  return html;
}

const screenTexts = [
  ">_",
  "> H",
  "> He",
  "> Hel",
  "> Hell",
  "> Hello",
  "> Hello_",
];

export default function PixelCharacter({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameIdx = 0;
    let textIdx = 0;
    const el = ref.current;
    const screenEl = screenRef.current;
    if (!el) return;

    const render = () => {
      el.innerHTML = renderFrame(frames[frameIdx]);
      if (screenEl) {
        if (frames[frameIdx] === leftType) {
          textIdx = Math.min(textIdx + 1, screenTexts.length - 1);
        } else if (frames[frameIdx] === rightType) {
          textIdx = Math.min(textIdx + 2, screenTexts.length - 1);
        } else if (frameIdx === 0) {
          textIdx = 0;
        }
        screenEl.textContent = screenTexts[textIdx];
      }
    };

    render();
    const interval = setInterval(() => {
      frameIdx = (frameIdx + 1) % frames.length;
      render();
    }, 83);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`relative inline-block ${className || ""}`}
      style={{
        width: W * PIXEL + 80,
        height: H * PIXEL + 40,
      }}
    >
      <div
        ref={screenRef}
        className="absolute left-1/2 -translate-x-1/2 font-pixel text-[10px] leading-none flex items-center justify-center"
        style={{
          top: 0,
          width: 80,
          height: 24,
          background: "#1a1a1a",
          border: "2px solid #81B29A",
          color: "#00FF88",
          padding: "4px 6px",
          imageRendering: "pixelated",
        }}
      >
        &gt;_
      </div>
      <div
        ref={ref}
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 34,
          width: W * PIXEL,
          height: H * PIXEL,
          imageRendering: "pixelated",
        }}
      />
    </div>
  );
}
