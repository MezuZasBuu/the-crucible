/**
 * Original emblems for the Twelve Callings, drawn for The Crucible.
 * One visual language: 48×48 grid, 2px round strokes, a soft tinted mass
 * behind the main shape, and small solid points as accents.
 */

import React from 'react';

/** Soft mass behind a shape — follows the emblem's colour. */
const tint = { fill: 'currentColor', fillOpacity: 0.16, stroke: 'none' } as const;
const solid = { fill: 'currentColor', stroke: 'none' } as const;

export const CALLING_ART: Record<string, React.ReactNode> = {
  // The Trailblazer — sun breaking the horizon, one ray leading upward
  sunrise: (
    <>
      <path d="M13 33a11 11 0 0 1 22 0z" {...tint} />
      <path d="M13 33a11 11 0 0 1 22 0" />
      <path d="M5 33h38M11 39h26" />
      <path d="M24 18V6M19 11l5-5 5 5" />
      <path d="M10 21l4 3.500M38 21l-4 3.500" />
    </>
  ),
  // The Stargazer — crescent moon holding a bright star
  stars: (
    <>
      <path d="M27 7a17 17 0 1 0 14 26A14 14 0 0 1 27 7z" {...tint} />
      <path d="M27 7a17 17 0 1 0 14 26A14 14 0 0 1 27 7z" />
      <path d="M34 12l1.800 5.200L41 19l-5.200 1.800L34 26l-1.800-5.200L27 19l5.200-1.800z" {...solid} />
      <circle cx="17" cy="21" r="1.500" {...solid} />
      <circle cx="21" cy="33" r="1.200" {...solid} />
    </>
  ),
  // The Wayfarer — a ship under sail
  ship: (
    <>
      <path d="M26 8c8 6 11 13 11 21H26z" {...tint} />
      <path d="M26 6v27M26 8c8 6 11 13 11 21H26M22 13c-5 4-8 10-9 16h9z" />
      <path d="M8 33h33l-5 6H14z" />
      <path d="M6 43c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2" />
    </>
  ),
  // The Wellspring — water rising from a spring
  water: (
    <>
      <path d="M9 34c0 5 7 8 15 8s15-3 15-8z" {...tint} />
      <path d="M9 34h30c0 5-7 8-15 8s-15-3-15-8z" />
      <path d="M24 34V16M24 22c0-7-11-7-11 2M24 22c0-7 11-7 11 2" />
      <path d="M24 5c2 3 3 4.500 3 6a3 3 0 0 1-6 0c0-1.500 1-3 3-6z" {...solid} />
      <circle cx="13" cy="29" r="1.500" {...solid} />
      <circle cx="35" cy="29" r="1.500" {...solid} />
    </>
  ),
  // The Listener — a shell catching sound
  ear: (
    <>
      <path d="M22 41L8 22c2-9 9-14 17-13s13 9 11 19c-1 6-7 11-14 13z" {...tint} />
      <path d="M22 41L8 22c2-9 9-14 17-13s13 9 11 19c-1 6-7 11-14 13z" />
      <path d="M22 41L15 13M22 41l3-32M22 41l11-24" />
      <path d="M40 9c3 3 4.500 6 4.500 10M37 13c1.500 1.800 2.500 3.500 2.500 6" />
    </>
  ),
  // The Sentinel — a shield with a watchful centre
  shield: (
    <>
      <path d="M24 5l15 5v12c0 10-6 17-15 21-9-4-15-11-15-21V10z" {...tint} />
      <path d="M24 5l15 5v12c0 10-6 17-15 21-9-4-15-11-15-21V10z" />
      <path d="M14 23c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z" />
      <circle cx="24" cy="23" r="3" {...solid} />
    </>
  ),
  // The Cultivator — a seed putting out two leaves
  sprout: (
    <>
      <path d="M24 24c-1-8-7-13-15-12 0 8 6 13 15 12zM24 20c0-8 6-13 15-13 0 9-6 14-15 13z" {...tint} />
      <path d="M24 24c-1-8-7-13-15-12 0 8 6 13 15 12zM24 20c0-8 6-13 15-13 0 9-6 14-15 13z" />
      <path d="M24 34V20" />
      <path d="M7 34h34" />
      <path d="M24 34c-4 0-6 3-6 5s3 4 6 4 6-2 6-4-2-5-6-5z" />
    </>
  ),
  // The Memory Keeper — an hourglass
  hourglass: (
    <>
      <path d="M16 39c0-6 5-8 8-11 3 3 8 5 8 11zM19 15h10l-5 6z" {...tint} />
      <path d="M11 6h26M11 42h26" />
      <path d="M14 6c0 10 7 13 10 18 3-5 10-8 10-18M14 42c0-10 7-13 10-18 3 5 10 8 10 18" />
      <path d="M19 15h10" />
      <circle cx="24" cy="30" r="1.200" {...solid} />
      <circle cx="24" cy="34.500" r="1.200" {...solid} />
    </>
  ),
  // The Flamekeeper — a flame held in a bowl
  flame: (
    <>
      <path d="M24 5c1 8 10 11 10 19a10 10 0 0 1-20 0c0-4 2-7 5-9 0 3 1 5 3 6-1-6 0-12 2-16z" {...tint} />
      <path d="M24 5c1 8 10 11 10 19a10 10 0 0 1-20 0c0-4 2-7 5-9 0 3 1 5 3 6-1-6 0-12 2-16z" />
      <path d="M24 32c-2.500 0-4-1.800-4-4 0-2.500 2.500-4 4-7 1.500 3 4 4.500 4 7 0 2.200-1.500 4-4 4z" {...solid} />
      <path d="M9 36h30c-2 4-7 7-15 7s-13-3-15-7z" />
    </>
  ),
  // The Arbiter — balanced scales
  scales: (
    <>
      <path d="M5 27h14c0 4-3 6-7 6s-7-2-7-6zM29 27h14c0 4-3 6-7 6s-7-2-7-6z" {...tint} />
      <path d="M24 9v32M15 42h18M11 13h26" />
      <path d="M12 13L5 27h14zM36 13l-7 14h14z" />
      <path d="M5 27c0 4 3 6 7 6s7-2 7-6M29 27c0 4 3 6 7 6s7-2 7-6" />
      <circle cx="24" cy="9" r="3" {...solid} />
    </>
  ),
  // The Host — a tied sheaf of grain
  grain: (
    <>
      <path d="M24 5c4 4 4 9 0 13-4-4-4-9 0-13zM11 10c6 1 9 5 9 11-6-1-9-5-9-11zM37 10c-6 1-9 5-9 11 6-1 9-5 9-11z" {...tint} />
      <path d="M24 5c4 4 4 9 0 13-4-4-4-9 0-13zM11 10c6 1 9 5 9 11-6-1-9-5-9-11zM37 10c-6 1-9 5-9 11 6-1 9-5 9-11z" />
      <path d="M24 18v25M17 18c2 7 5 9 7 14M31 18c-2 7-5 9-7 14M24 32c-2 4-5 8-9 11M24 32c2 4 5 8 9 11" />
      <path d="M18 31h12" strokeWidth="3.500" />
    </>
  ),
  // The Messenger — a feather in flight
  feather: (
    <>
      <path d="M42 6C27 7 14 17 13 34l5 0c14 0 23-12 24-28z" {...tint} />
      <path d="M42 6C27 7 14 17 13 34l5 0c14 0 23-12 24-28z" />
      <path d="M6 43C15 31 24 22 36 13" />
      <path d="M21 26l10 0M27 19l8 0M17 32h-3" />
    </>
  )
};
