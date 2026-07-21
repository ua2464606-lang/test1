/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmoothScroll } from './components/SmoothScroll';
import { Experience } from './components/Experience';
import { CinematicOverlay } from './components/CinematicOverlay';
import { ContentSections } from './components/ContentSections';
import { PremiumUI } from './components/PremiumUI';

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative w-full text-white selection:bg-[#fbbc04]/40 md:cursor-none">
        <Experience />
        <CinematicOverlay />
        <ContentSections />
        <PremiumUI />
      </div>
    </SmoothScroll>
  );
}
