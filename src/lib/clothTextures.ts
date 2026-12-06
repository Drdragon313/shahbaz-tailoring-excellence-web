/**
 * Procedural cloth textures as inline SVG data URIs (no image files).
 * They are greyscale relief maps meant for `mix-blend-mode: overlay`
 * (which keeps dark colours dark): mid-grey leaves the page untouched, lighter
 * and darker areas read as the raised and sunken parts of fabric.
 */

const svg = (body: string, w: number, h: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`
  )}")`;

/** Fine woven grain: high-frequency fibre noise. Tiles seamlessly. */
export const WEAVE_TEXTURE = svg(
  `<filter id='w' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>
     <feTurbulence type='fractalNoise' baseFrequency='0.9 0.35' numOctaves='2' seed='3' stitchTiles='stitch'/>
     <feColorMatrix type='matrix' values='0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1'/>
   </filter>
   <rect width='100%' height='100%' filter='url(#w)'/>`,
  240,
  240
);

/** Diagonal twill lines, like suiting cloth. */
export const TWILL_TEXTURE =
  "repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 1px, rgba(0,0,0,0) 1px 4px, rgba(0,0,0,0.08) 4px 5px, rgba(0,0,0,0) 5px 7px)";

/**
 * Lit creases ("silvatein"). Flat cloth lights to sin(42°) ≈ 0.67, so the result
 * is scaled by 0.75 to land flat areas on neutral mid-grey (0.5) and only the
 * folds lighten or darken the page. `stretchX`/`stretchY` set the crease direction:
 * a low X frequency gives long horizontal folds, a low Y frequency vertical ones.
 */
function creases(fx: number, fy: number, seed: number, surface: number, size: number) {
  return svg(
    `<filter id='c' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>
       <feTurbulence type='fractalNoise' baseFrequency='${fx} ${fy}' numOctaves='3' seed='${seed}' stitchTiles='stitch'/>
       <feDiffuseLighting lighting-color='#fff' surfaceScale='${surface}' diffuseConstant='1'>
         <feDistantLight azimuth='235' elevation='42'/>
       </feDiffuseLighting>
       <feComponentTransfer>
         <feFuncR type='linear' slope='0.75'/>
         <feFuncG type='linear' slope='0.75'/>
         <feFuncB type='linear' slope='0.75'/>
       </feComponentTransfer>
     </filter>
     <rect width='100%' height='100%' filter='url(#c)'/>`,
    size,
    size
  );
}

/** Soft resting creases for every section. */
export const SOFT_CREASES = creases(0.0016, 0.006, 11, 4, 900);
