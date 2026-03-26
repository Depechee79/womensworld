# **Design System Completo — Gavin Schneider Productions (gsproductions.co.za)**

Aquí tienes **todos los tokens, átomos, moléculas y organismos** extraídos directamente del inspector del sitio, con atributos exactos y valores reales del CSS.

https://www.awwwards.com/sites/gavin-schneider-productions\#typography

---

## **🔧 1\. TOKENS (Design Tokens)**

### **1.1 Sistema de Tipado Fluido (Fluid Type System)**

El sitio usa un sistema de **rem fluido basado en viewport** con una variable CSS `--gfs` (Global Font Scale):

css  
:root {  
  \--gfs: 390; /\* Mobile \*/  
}

html {  
  font-size: calc(100vw / var(\--gfs));  
  overscroll-behavior: none;  
  text-size-adjust: 100%;  
  \-webkit-font-smoothing: antialiased;  
  \-webkit-tap-highlight-color: rgba(0, 0, 0, 0);  
}

body {  
  font-size: 16rem;  
}

\* {  
  box-sizing: border-box;  
}

@media (min-width: 481px) {  
  :root { \--gfs: 1440; }  
}

@media (min-width: 1921px) {  
  :root { \--gfs: 1920; }  
}

Esto significa que `1rem = 100vw / 1440` en desktop. Un valor como `10rem` \= \~10.6px a 1527px de viewport.

### **1.2 Tipografías (@font-face)**

css  
@font-face {  
  font-family: SuisseAntique;  
  src: url("/fonts/SuisseIntl-Semibold.woff2") format("woff2");  
  font-style: normal;  
  font-display: swap;  
  font-weight: 600;  
}

@font-face {  
  font-family: SuisseRegular;  
  src: url("/fonts/SuisseIntl-Regular.woff2") format("woff2");  
  font-style: normal;  
  font-display: swap;  
  font-weight: 400;  
}

@font-face {  
  font-family: SuisseMedium;  
  src: url("/fonts/SuisseIntl-Medium.woff2") format("woff2");  
  font-style: normal;  
  font-display: swap;  
  font-weight: 500;  
}

### **1.3 Escala Tipográfica (Text Classes)**

css  
/\* Todas estas clases usan SuisseMedium, sans-serif \*/  
.text\_FT, .text\_L, .text\_MENU, .text\_MP, .text\_M,  
.text\_NAV, .text\_PER, .text\_PRE, .text\_S,  
.text\_XLP, .text\_XL {  
  font-family: SuisseMedium, sans-serif;  
}

/\* Excepto la clase de cuerpo \*/  
.text\_P {  
  font-family: SuisseRegular, sans-serif;  
}

/\* Y el logo \*/  
.text\_LOGO {  
  font-family: SuisseAntique, sans-serif;  
}

**Tamaños base (mobile-first):**

| Clase | font-size | line-height | letter-spacing |
| ----- | ----- | ----- | ----- |
| `.text_MENU` | `48rem` | `48rem` | `0` |
| `.text_XL` | `20rem` | `20rem` | `-0.03em` |
| `.text_XLP` | `20rem` | `20rem` | `0` |
| `.text_L` | `24rem` | `24rem` | `0` |
| `.text_FT` | `24rem` | `24rem` | `0` |
| `.text_LOGO` | `16rem` | `16rem` | `-0.03em` |
| `.text_PRE` | `14rem` | `14rem` | `0` |
| `.text_MP` | `12rem` | `14rem` | `0` |
| `.text_P` | `12rem` | `14rem` | `0` |
| `.text_M` / `.text_S` | `10rem` | `10rem` | `0` |
| `.text_NAV` | `10rem` | `10rem` | `0` |
| `.text_PER` | `8rem` | `8rem` | `0` |

**Breakpoint min-width: 481px:**

| Clase | font-size | line-height |
| ----- | ----- | ----- |
| `.text_XL` | `30rem` | `32rem` |
| `.text_L` | `28rem` | `28rem` |
| `.text_XLP` | `18rem` | `18rem` |
| `.text_MP` | `12rem` | `14rem` |
| `.text_P` | `10rem` | `12rem` |
| `.text_LOGO` | `16rem` | `16rem` |
| `.text_FT` | `10rem` | `10rem` |

### **1.4 Paleta de Colores**

css  
/\* Backgrounds \*/  
\--bg-primary:    rgb(251, 251, 251);  /\* \#FBFBFB \- body background \*/  
\--bg-secondary:  rgb(242, 242, 242);  /\* \#F2F2F2 \- cookie banner, image placeholder \*/  
\--bg-tertiary:   rgb(240, 240, 240);  /\* \#F0F0F0 \- image shimmer bg \*/  
\--bg-dark:       rgb(0, 0, 0);        /\* \#000000 \*/  
\--bg-dark-alt:   rgb(48, 48, 46);     /\* \#30302E \*/  
\--bg-warm:       rgb(250, 249, 245);  /\* \#FAF9F5 \*/  
\--bg-overlay:    rgba(31, 30, 29, 0.15);

/\* Text colors \*/  
\--color-black:   rgb(0, 0, 0);        /\* \#000000 \- primary text \*/  
\--color-dark:    rgb(20, 20, 19);     /\* \#141413 \*/  
\--color-grey:    rgb(151, 151, 151);  /\* \#979797 \*/  
\--color-mgrey:   rgb(133, 144, 153);  /\* \#859099 \*/  
\--color-bgrey:   rgb(104, 104, 104);  /\* \#686868 \*/  
\--color-white:   rgb(255, 255, 255);  /\* \#FFFFFF \*/  
\--color-accent:  rgb(240, 68, 56);    /\* \#F04438 \- underline accent \*/

**Clases de color utilitarias:**

css  
.text\_grey  { color: rgb(151, 151, 151); }  
.text\_mgrey { color: rgb(133, 144, 153); }  
.text\_bgrey { color: rgb(104, 104, 104); }

### **1.5 Espaciado (Spacing)**

css  
/\* Global padding \*/  
.global\_padding {  
  padding-left: 12rem;   /\* Mobile \*/  
  padding-right: 12rem;  
}  
@media (min-width: 480px) {  
  .global\_padding {  
    padding-left: 8rem;   /\* Desktop \*/  
    padding-right: 8rem;  
  }  
}

/\* Global push (top offset) \*/  
.global\_push {  
  padding-top: 64rem;    /\* Mobile \*/  
}  
@media (min-width: 480px) {  
  .global\_push {  
    padding-top: 84rem;  /\* Desktop \*/  
  }  
}

/\* Gap base: 8rem \*/  
/\* Column gap en grids: 4rem (mobile) / 8rem (desktop) \*/  
\`\`\`

\#\#\# 1.6 Z-Index Scale  
\`\`\`  
z-index: 2    → contenido básico, scroll progress  
z-index: 3    → contenido elevado  
z-index: 20   → overlays (cookie banner, contenido sticky)  
z-index: 998  → navegación fija

### **1.7 Border Radius**

css  
\--radius-sm: 6px;  
\--radius-md: 8px;  
\--radius-lg: 14px;  
\--radius-round: 100rem;   /\* pill / circle \*/  
\--radius-circle: 50%;  
\`\`\`

\#\#\# 1.8 Breakpoints  
\`\`\`  
480px   → Tablet landscape (grid 8→12 cols)  
481px   → Typography scale change  
768px   → Medium desktop  
769px   → Medium+ adjustments  
1024px  → Large tablet max  
1281px  → Large desktop  
1921px  → Extra large (\--gfs: 1920)  
1981px  → Ultra wide adjustments  
---

## **⚛️ 2\. ÁTOMOS (Atoms)**

### **2.1 Átomo: Imagen con Parallax**

css  
.image\_root {  
  overflow: clip;  
  will-change: transform;  
  background: rgb(240, 240, 240);  
  transition: background 0.3s linear;  
  position: relative;  
  width: 100%;  
  height: 100%;  
}

/\* Shimmer placeholder (before image loads) \*/  
.image\_root::before {  
  content: "";  
  position: absolute;  
  top: 0; left: 0;  
  width: 100%; height: 100%;  
  background: linear-gradient(  
    90deg,  
    transparent,  
    rgba(255, 255, 255, 0.1) 25%,  
    rgba(255, 255, 255, 0.3) 50%,  
    rgba(255, 255, 255, 0.1) 75%,  
    transparent  
  ) 0% 0% / 200% 100%;  
}

.image\_root.image\_loaded::before {  
  display: none;  
}

/\* Parallax effect \*/  
.image\_root.image\_parallax {  
  will-change: transform;  
  display: flex;  
  align-items: center;  
}

.image\_root.image\_parallax img {  
  will-change: transform;  
  transform: translateZ(0px);  
  object-fit: cover;  
  height: 111%;  /\* Extra height for parallax range \*/  
}

/\* Filters \*/  
.image\_root.image\_round { border-radius: 50%; }  
.image\_root.image\_bwFilter { filter: grayscale(100%); }

### **2.2 Átomo: Link con Underline Animado**

css  
.link\_underline {  
  display: flex;  
  align-items: center;  
  gap: 8rem;  
  width: 100%;  
  background-image: linear-gradient(  
    transparent calc(100% \- 1rem),  
    rgb(0, 0, 0) 1rem  
  );  
  background-repeat: no-repeat;  
  background-size: 0px 100%;  
  background-position: 100% center;  
  transition: background-size 0.35s ease-out;  
  animation-fill-mode: forwards;  
}

/\* Hover → underline fills \*/  
.link\_underline:hover {  
  background-size: 100% 100%;  
  background-position: 0% center;  
}

/\* SVG arrow icon inside link \*/  
.link\_underline svg {  
  width: 18rem;  
  height: 18rem;  
  overflow: clip;  
  border-radius: 100rem;  
}

.link\_underline svg path {  
  transition: 0.35s cubic-bezier(0.25, 1, 0.5, 1);  
}

### **2.3 Átomo: Link con Rotación (Rotate)**

css  
.link\_rotate {  
  display: flex;  
  align-items: flex-end;  
  position: relative;  
  overflow: hidden;  
  height: fit-content;  
}

/\* Double text technique for hover animation \*/  
.link\_rotate span:first-child {  
  display: flex;  
  transition: transform 0.475s cubic-bezier(0.76, 0, 0.24, 1);  
}

.link\_rotate span:last-child {  
  display: flex;  
  position: absolute;  
  transform: translateY(120%);  
  transition: transform 0.475s cubic-bezier(0.76, 0, 0.24, 1);  
}

/\* Hover: first slides up, second slides in \*/  
@media (hover: hover) and (pointer: fine) {  
  .link\_rotate:hover span:first-child {  
    transform: translateY(\-120%);  
  }  
  .link\_rotate:hover span:last-child {  
    transform: translateY(0);  
  }  
}

### **2.4 Átomo: Text Underline Accent**

css  
.text\_underline {  
  display: inline-flex;  
  align-items: center;  
  gap: 8rem;  
  width: auto;  
  position: relative;  
  color: rgb(240, 68, 56); /\* Accent red \*/  
}

.text\_underline::before {  
  content: "";  
  position: absolute;  
  bottom: 0; left: 0; right: 0;  
  height: 100%;  
  background: currentcolor;  
  mix-blend-mode: difference;  
  transform: scaleX(0);  
  transform-origin: right center;  
  transition: transform 0.35s ease-out;  
}  
---

## **🧬 3\. MOLÉCULAS (Molecules)**

### **3.1 Molécula: Navegación (Nav Banner)**

css  
.Nav\_navigation {  
  position: fixed;  
  top: 0; left: 0; right: 0;  
  z-index: 998;  
  color: rgb(255, 255, 255);  
  mix-blend-mode: difference;  
}

.Nav\_banner {  
  position: relative;  
  z-index: 2;  
}

/\* Logo \*/  
.Nav\_logo {  
  grid-column: 1 / 3;  
  height: fit-content;  
  overflow: hidden;  
  margin: 12rem 0 10rem;  
  position: relative;  
  cursor: pointer;  
  color: rgb(255, 255, 255);  
}

.Nav\_logoText {  
  display: inline-block;  
  white-space: nowrap;  
  position: relative;  
}

/\* Logo expand animation (GSP → Gavin Schneider Productions) \*/  
.Nav\_expandText {  
  display: inline-flex;  
  width: 0;  
  overflow: hidden;  
  margin-right: 0;  
  height: 100%;  
  will-change: width, transform;  
}

.Nav\_expandText,  
.Nav\_expandText .Nav\_letter {  
  backface-visibility: hidden;  
  transform: translateZ(0px);  
}

.Nav\_expandText .Nav\_letter {  
  opacity: 0;  
  will-change: opacity, transform;  
  display: inline-block;  
}

/\* View Toggle (List/Grid) \*/  
.Nav\_viewToggle {  
  display: flex;  
  gap: 8rem;  
  grid-column: 3 / 4;  
  align-items: center;  
}

/\* Desktop links \*/  
.Nav\_desktopLinks {  
  display: flex;  
  gap: 8rem;  
  grid-column: 8 / \-1;  
  justify-content: flex-end;  
  align-items: center;  
}

/\* Active / Inactive link states \*/  
.Nav\_activeLink {  
  /\* font: SuisseMedium, 10rem, color: white via blend mode \*/  
}

.Nav\_inactiveLink {  
  /\* Same font but visually dimmer in context \*/  
}

### **3.2 Molécula: Cookie Banner**

css  
.cookie\_root {  
  position: fixed;  
  bottom: 4rem;  
  right: 4rem;  
  left: 4rem;  
  padding: 0 8rem;  
  background: rgb(242, 242, 242);  
  z-index: 20;  
  border-radius: 0;  
  max-width: 273rem;  
}

.cookie\_overview {  
  display: flex;  
  justify-content: space-between;  
  align-items: center;  
  position: relative;  
  padding: 7rem 0 5rem;  
}

/\* Separator after manage button \*/  
.cookie\_overview div button:first-of-type::after {  
  content: "";  
  display: block;  
  width: 1px;  
  height: 9rem;  
  background: rgb(133, 144, 153);  
  margin-left: 4rem;  
}

.cookie\_description {  
  padding-top: 12rem;  
  padding-bottom: 12rem;  
  position: relative;  
}

/\* Divider line \*/  
.cookie\_description::after {  
  content: "";  
  position: absolute;  
  /\* top border separator \*/  
}

### **3.3 Molécula: Scroll Progress Indicator**

css  
.verticalSlider\_scroll\_progress {  
  position: fixed;  
  bottom: 8rem;  
  right: 8rem;  
  z-index: 2;  
  width: 16rem;  
  height: 50vh;  
  margin: 0;  
  padding: 0;  
  transform: translateY(\-2rem);  
  pointer-events: none;  
}

.verticalSlider\_scroll\_progress span {  
  position: absolute;  
  bottom: 0;  
  right: 0;  
  width: fit-content;  
  transition: none;  
  /\* Uses .text\_M class → SuisseMedium 10rem \*/  
}  
---

## **🏗️ 4\. ORGANISMOS (Organisms)**

### **4.1 Organismo: Grid System (12-Column)**

css  
/\* Mobile: 8 columns \*/  
.global\_grid\_12 {  
  display: grid;  
  grid-template-columns: repeat(8, 1fr);  
  column-gap: 4rem;  
}

/\* Desktop: 12 columns \*/  
@media (min-width: 480px) {  
  .global\_grid\_12 {  
    display: grid;  
    grid-template-columns: repeat(12, 1fr);  
    column-gap: 8rem;  
  }  
}

/\* Sub-grids \*/  
.global\_grid\_4 {  
  display: grid;  
  grid-template-columns: repeat(4, 1fr);  
  column-gap: 8rem;  
}

.global\_grid\_2 {  
  display: grid;  
  grid-template-columns: repeat(2, 1fr);  
  column-gap: 8rem;  
}

### **4.2 Organismo: Vertical Slider (Home – List View)**

css  
.verticalSlider\_root {  
  padding-top: 58rem;  
  padding-bottom: 12rem;  
  min-height: 100dvh;  
  background: rgb(251, 251, 251);  
}

/\* Each project card \*/  
.verticalSlider\_card {  
  position: relative;  
  height: 658rem;  
  width: 100%;  
  overflow: clip;  
  clip-path: inset(0px);  
  padding-bottom: 8rem;  
}

.verticalSlider\_card:last-child {  
  padding-bottom: 0;  
}

/\* Content overlay (grid-based) \*/  
.verticalSlider\_content {  
  position: absolute;  
  top: 0;  
  padding: 0;  
  z-index: 20;  
  width: 100%;  
  height: 100vh;  
}

/\* Image wrapper \*/  
.verticalSlider\_imageWrap {  
  grid-column: 3 / 7;  /\* Takes 4 of 12 columns \*/  
  position: relative;  
}

/\* Image count label \*/  
.verticalSlider\_imageLength {  
  left: 8rem;  
  grid-column: 1 / 2;  
  display: flex;  
  flex-direction: row;  
  justify-content: flex-start;  
  align-items: stretch;  
  position: sticky;  
  top: 50%;  
  transform: translateY(\-100%);  
}

/\* Project info (Client/Photographer) \*/  
.verticalSlider\_information {  
  right: 8rem;  
  grid-column: 8 / \-1;  /\* Last 5 columns \*/  
  display: grid;  
  grid-template-columns: repeat(5, 1fr);  
  gap: 8rem;  
  overflow: clip;  
  position: sticky;  
  top: 50%;  
  transform: translateY(\-100%);  
}

/\* Name spans 3 columns \*/  
.verticalSlider\_information .verticalSlider\_name {  
  grid-column: span 3;  
}

/\* Label spans 2 columns \*/  
.verticalSlider\_information .verticalSlider\_label {  
  grid-column: span 2;  
}

### **4.3 Organismo: Horizontal Slider (Project Detail Page – Stills)**

css  
.stillsSlider\_container {  
  position: relative;  
  display: flex;  
  gap: 8rem;  
  flex-direction: row;  
  justify-content: flex-start;  
  align-items: flex-end;  
  width: 100%;  
  height: 100dvh;  
  overflow: hidden;  
  background: rgb(251, 251, 251);  
}

/\* Scroll container (horizontal drag) \*/  
.stillsSlider\_horizontal\_\_scroll\_\_container {  
  display: flex;  
  gap: 246rem;  
  flex-direction: row;  
  justify-content: flex-start;  
  align-items: center;  
  width: fit-content;  
  height: 100%;  
  will-change: transform;  
}

/\* Info row \*/  
.stillsSlider\_information {  
  display: flex;  
  gap: 8rem;  
  flex-direction: row;  
}

.stillsSlider\_information .stillsSlider\_name {  
  width: 231rem;  
}

.stillsSlider\_information .stillsSlider\_photographer {  
  width: 350rem;  
}

/\* Next project section \*/  
.stillsSlider\_next\_project {  
  display: grid;  
  grid-template-columns: repeat(5, 1fr);  
  gap: 8rem;  
  align-items: center;  
  width: fit-content;  
  min-width: 589rem;  
  height: 100%;  
}

### **4.4 Organismo: Footer**

css  
.footer\_root {  
  position: absolute;  
  bottom: 0; left: 0; right: 0;  
  mix-blend-mode: difference;  
  align-items: center;  
  padding-top: 11rem;  
  padding-bottom: 11rem;  
}

/\* Uses global\_grid\_12 \*/  
.footer\_copyright   { grid-column: 1 / 3; }  
.footer\_link:first-of-type  { grid-column: 8 / 9; }  
.footer\_link:nth-of-type(2) { grid-column: 9 / 10; }  
.footer\_link:nth-of-type(3) { grid-column: 10 / 11; }  
.footer\_link:last-of-type   { grid-column: 11 / \-1; justify-self: flex-end; }

/\* Grid view mode \*/  
.footer\_root.footer\_gridView {  
  position: relative;  
}

/\* Mobile \*/  
@media (max-width: 480px) {  
  .footer\_root {  
    position: relative;  
    padding-top: 11rem;  
    row-gap: 7rem;  
  }  
  .footer\_copyright { grid-area: 1 / 1 / auto / \-1; }  
  .footer\_link:first-of-type { grid-area: 2 / 1 / auto / 3; }  
  /\* ... stacked layout \*/  
}

### **4.5 Organismo: Page Transition**

css  
.transition\_page {  
  position: relative;  
  z-index: 0;  
  will-change: height, opacity;  
  overflow: clip;  
}

.transition\_page:nth-child(1 of div.transition\_page) { z-index: 2; }  
.transition\_page:nth-child(2 of div.transition\_page) { z-index: 1; }  
---

## **🎬 5\. SISTEMA DE ANIMACIONES**

### **5.1 Easing Curves**

css  
/\* Principal easings del sitio \*/  
\--ease-out-expo:    cubic-bezier(0.165, 0.84, 0.44, 1);  
\--ease-out-quart:   cubic-bezier(0.25, 1, 0.5, 1);  
\--ease-out-cubic:   cubic-bezier(0.2, 0.6, 0.1, 1);  
\--ease-in-out-sine: cubic-bezier(0.645, 0.045, 0.355, 1);  
\--ease-in-out-quint: cubic-bezier(0.76, 0, 0.24, 1);  
\--ease-smooth:      cubic-bezier(0.5, 0.5, 0.1, 1);

### **5.2 Animaciones de Entrada**

css  
/\* Fade Up 20px \*/  
.ani\_fadeUp20 {  
  opacity: 0;  
  transform: translate3d(0, 20rem, 0);  
  transition: transform 1s cubic-bezier(0.2, 0.6, 0.1, 1),  
              opacity 1s linear;  
}  
.ani\_ready .ani\_fadeUp20 {  
  opacity: 1;  
  transform: translateZ(0);  
  transition-delay: var(\--delay);  
}

/\* Fade Up 50px \*/  
.ani\_fadeUp50 {  
  opacity: 0;  
  transform: translate3d(0, 50rem, 0);  
  transition: transform 1s cubic-bezier(0.2, 0.6, 0.1, 1),  
              opacity 1s linear;  
}

/\* Move Up (text reveal) \*/  
.ani\_moveUp {  
  transform: translate3d(0, 120%, 0);  
  transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1);  
}  
.ani\_ready .ani\_moveUp {  
  transform: translateZ(0);  
  transition-delay: var(\--delay);  
}

/\* Clip Reveal Up (image reveal) \*/  
.ani\_clipRevealUp {  
  clip-path: inset(100% 0 0 0);  
  opacity: 0;  
  transition: clip-path 1.25s cubic-bezier(0.165, 0.84, 0.44, 1) 0.15s,  
              opacity 1.25s cubic-bezier(0.165, 0.84, 0.44, 1) 0.15s;  
}  
.ani\_ready .ani\_clipRevealUp {  
  clip-path: inset(0 0 0 0);  
  opacity: 1;  
}

/\* Block Reveal \*/  
.ani\_blockReveal::before {  
  width: 0;  
  transition: width 1s cubic-bezier(0.5, 0.5, 0.1, 1);  
}  
.ani\_ready .ani\_blockReveal::before {  
  width: 100%;  
  transition-delay: var(\--delay);  
}

/\* Image parallax on scroll \*/  
/\* transform: 1.05s cubic-bezier(0.645, 0.045, 0.355, 1\) 0.25s \*/  
/\* filter:    1.05s cubic-bezier(0.645, 0.045, 0.355, 1\) 0.25s \*/

### **5.3 Transiciones de Interacción**

css  
/\* Nav hover rotación:       0.475s cubic-bezier(0.76, 0, 0.24, 1\) \*/  
/\* Underline hover:          0.35s ease-out \*/  
/\* Link arrow SVG:           0.35s cubic-bezier(0.25, 1, 0.5, 1\) \*/  
/\* Opacity fade:             0.3s linear \*/  
/\* Height accordion:         0.5s cubic-bezier(0.25, 1, 0.5, 1\) \*/  
/\* Background color:         0.2s \*/  
/\* Opacity micro:            0.2s \*/  
/\* Stagger delays:           1.25s, 1.35s, 1.39s, 1.43s, 1.47s \*/  
\`\`\`

\---

\#\# 🧰 6. TECNOLOGÍAS Y LIBRERÍAS

\- \*\*Framework:\*\* Next.js  
\- \*\*CMS:\*\* Sanity  
\- \*\*Hosting:\*\* AWS  
\- \*\*Smooth Scroll:\*\* Lenis (\`class="lenis"\` en HTML)  
\- \*\*CSS Architecture:\*\* CSS Modules (hash-based: \`Nav\_logo\_\_BiHkh\`)  
\- \*\*Animations:\*\* Intersection Observer (class toggle \`.ani\_ready\`)  
\- \*\*Parallax:\*\* Transform-based con \`will-change: transform\`  
\- \*\*Horizontal Scroll:\*\* Transform-based con \`will-change: transform\`

\---

\#\# 📐 7. ESTRUCTURA HTML SEMÁNTICA  
\`\`\`  
\<html class="lenis"\>  
  \<body\>  
    \<\!-- Cookie Banner (fixed, z:20) \--\>  
    \<div class="cookie\_root"\>...\</div\>

    \<\!-- Page Transition Wrapper \--\>  
    \<div class="transition\_page"\>

      \<\!-- Header/Nav (fixed, z:998, mix-blend-mode:difference) \--\>  
      \<header\>  
        \<nav class="Nav\_navigation global\_padding global\_grid\_12"\>  
          \<a class="Nav\_logo"\>GSP / Gavin Schneider Productions\</a\>  
          \<div class="Nav\_viewToggle"\>List | Grid\</div\>  
          \<ul class="Nav\_desktopLinks"\>  
            \<li\>\<a\>Stills\</a\>\</li\>  
            \<li\>\<a\>Motion\</a\>\</li\>  
            \<li\>\<a\>Culture\</a\>\</li\>  
            \<li\>\<a\>Information\</a\>\</li\>  
            \<li\>\<a\>Journal\</a\>\</li\>  
          \</ul\>  
        \</nav\>  
      \</header\>

      \<\!-- Main Content \--\>  
      \<main\>  
        \<section class="verticalSlider\_root"\>  
          \<\!-- Cards \--\>  
          \<a class="verticalSlider\_card global\_grid\_12"\>  
            \<div class="verticalSlider\_imageWrap"\>  
              \<picture class="image\_root image\_parallax ani\_clipRevealUp"\>  
                \<img /\>  
              \</picture\>  
            \</div\>  
            \<div class="verticalSlider\_content global\_grid\_12"\>  
              \<div class="verticalSlider\_imageLength text\_M"\>7 Images\</div\>  
              \<div class="verticalSlider\_information"\>  
                \<div class="verticalSlider\_label text\_M"\>Client\</div\>  
                \<div class="verticalSlider\_name text\_M"\>Brand Name\</div\>  
                \<div class="verticalSlider\_label text\_M"\>Photographer\</div\>  
                \<div class="verticalSlider\_name text\_M"\>Name\</div\>  
              \</div\>  
            \</div\>  
          \</a\>  
        \</section\>

        \<\!-- Scroll Progress (fixed, z:2) \--\>  
        \<div class="verticalSlider\_scroll\_progress"\>  
          \<span class="text\_M"\>0%\</span\>  
        \</div\>  
      \</main\>

      \<\!-- Footer (absolute bottom, mix-blend-mode:difference) \--\>  
      \<footer class="footer\_root global\_padding global\_grid\_12"\>  
        \<div class="footer\_copyright text\_M"\>© 2026 GSP\</div\>  
        \<a class="footer\_link link\_rotate text\_M"\>Privacy Policy\</a\>  
        \<a class="footer\_link link\_rotate text\_M"\>Cookie Policy\</a\>  
        \<a class="footer\_link link\_rotate text\_M"\>Popia Disclaimer\</a\>  
        \<a class="footer\_link link\_rotate text\_M"\>Site by Dash Digital\</a\>  
      \</footer\>  
    \</div\>  
  \</body\>  
\</html\>  
---

Este es el sistema de diseño completo extraído directamente del DOM e inspector del sitio. Los valores en `rem` son fluidos y se calculan como `100vw / --gfs`, donde `--gfs` es 390 (mobile), 1440 (desktop) o 1920 (ultrawide). Para replicar este sistema en tu proyecto, lo más importante es implementar el `html { font-size: calc(100vw/var(--gfs)); }` que hace que todos los valores `rem` sean proporcionales al viewport.

