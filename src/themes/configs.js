// The Porch's themes. Each names a ProPresenter theme file (a folder here with
// a straight copy of the theme's `Theme` file as Theme.bin) and which template
// slide and text boxes each kind of slide uses. Text box positions, sizes,
// fonts, alignment and colors are read from the theme file itself.
//
// Text boxes are picked by name, or by position among the slide's text boxes
// (0, 1, ...) where the theme left them unnamed.

// PostScript names used in the themes' RTF -> web fonts bundled in src/fonts
const FONTS = {
  'NHaasGroteskDSPro-55Rg': { family: 'Neue Haas Grotesk Display Pro', weight: 400 },
  'IBMPlexMono-Light': { family: 'IBM Plex Mono', weight: 300 },
  IBMPlexMono: { family: 'IBM Plex Mono', weight: 400 },
  'IBMPlexMono-Medium': { family: 'IBM Plex Mono', weight: 500 },
  'ClarendonURWExtWid-Lig': { family: 'Clarendon URW Extra Wide', weight: 300 },
};

// porch_slides fills every scripture block to 9 lines
const SCRIPTURE_LINES = 9;

// porch_slides' Inner Life positions, now used by Porch Generic too: the
// reference right of center and right-aligned against the divider, a wider
// text column starting further left, and the quote and point boxes raised.
const POSITIONS = {
  scripture: {
    text: { bounds: { x: 1358, y: 424, w: 2111, h: 908 } },
    reference: { bounds: { x: 330, y: 690, w: 821, h: 371 }, align: 'right' },
    shapes: [{ bounds: { x: 1250, y: 469, w: 8, h: 818 } }],
  },
  quote: {
    text: { bounds: { x: 612, y: 518, w: 2615, h: 585 } },
    reference: { bounds: { x: 1009, y: 1114, w: 1822, h: 105 } },
  },
  point: { text: { bounds: { x: 480, y: 326, w: 2880, h: 1100 } } },
};

export const THEME_CONFIGS = [
  {
    // Generic Porch look: light text, mono reference, divider. The 4K copies of
    // the "One Off Center" slides live in the _Porch Awaken theme file (the
    // _Porch Generic file has them at 1920×1080). Since 2026-12-01 its boxes
    // sit at the Inner Life positions.
    id: 'porch-generic',
    name: 'Porch Generic',
    fileWord: 'Porch',
    file: 'porch-generic',
    fonts: FONTS,
    dark: false,
    layouts: {
      scripture: { slide: 'One Off Center Scripture -KM', text: 'Bible Text', reference: 'Reference', maxLines: SCRIPTURE_LINES, adjust: POSITIONS.scripture },
      quote: { slide: 'One Off Center Quote', text: 1, reference: 0, adjust: POSITIONS.quote },
      point: { slide: 'One Off Center Point', adjust: POSITIONS.point },
    },
  },
  {
    // Lover's Series (_Porch Series): black text for a light background
    id: 'lovers-series',
    name: 'Lover’s Series',
    fileWord: 'Lovers',
    file: 'lovers',
    fonts: FONTS,
    dark: true,
    layouts: {
      scripture: { slide: "Lover's Scripture", text: 'Bible Text', reference: 'Reference', maxLines: SCRIPTURE_LINES },
      quote: { slide: 'Lovers Quote', text: 1, reference: 0 },
      point: { slide: 'Lovers Point' },
    },
  },
  {
    // The Inner Life has no ProPresenter theme file yet. It uses the Lover's
    // slides moved to porch_slides' Inner Life positions: the reference right
    // of center and right-aligned, a wider text column, sentence-case points.
    id: 'inner-life',
    name: 'The Inner Life',
    fileWord: 'Inner_Life',
    file: 'lovers',
    fonts: FONTS,
    dark: true,
    sentenceCasePoints: true,
    layouts: {
      scripture: { slide: "Lover's Scripture", text: 'Bible Text', reference: 'Reference', maxLines: SCRIPTURE_LINES, adjust: POSITIONS.scripture },
      quote: { slide: 'Lovers Quote', text: 1, reference: 0, adjust: POSITIONS.quote },
      point: { slide: 'Lovers Point', adjust: { text: { ...POSITIONS.point.text, caps: false } } },
    },
  },
  {
    // Christmas at the Porch (CATP), from the sample presentation in
    // _Series Theme Assets, made into a theme file with scripts/pro-to-theme.mjs.
    // Light text, Clarendon reference and points in all caps, no nameplate.
    // The sample has no quote slide: a quote is the scripture slide's boxes
    // set out like Porch Generic's quote (no divider, author centered below),
    // so the author keeps CATP's Clarendon.
    id: 'christmas-porch',
    name: 'Christmas at the Porch',
    fileWord: 'CATP',
    file: 'catp',
    fonts: FONTS,
    dark: false,
    layouts: {
      scripture: { slide: 'CATP Scripture', text: 'Bible Text', reference: 'Reference', maxLines: SCRIPTURE_LINES },
      quote: {
        slide: 'CATP Scripture',
        text: 'Bible Text',
        reference: 'Reference',
        adjust: { ...POSITIONS.quote, reference: { ...POSITIONS.quote.reference, align: 'center' }, shapes: 'none' },
      },
      point: { slide: 'CATP Point', text: 0 },
    },
  },
];
