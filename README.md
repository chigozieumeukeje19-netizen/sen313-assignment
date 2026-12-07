# SEN 313 UI Lab

BU-SEN 313: Mobile Application Design
Umeukeje Chigozie · Matric 24/1005 · Group C · Software Engineering

One Expo app, four tasks. The home screen lists the tasks and each one opens on its own screen.

Built on Expo SDK 58, React Native 0.88.1 and TypeScript (strict). Every screen keeps the class layout: imports at the top, one `export default function`, then `StyleSheet.create` at the bottom.

> **Status:** iOS mount times and iOS screenshots are in, taken on a real iPhone through Expo Go. Still to do: the FPS columns, every Android number and screenshot, and anything else marked **TODO**. Nothing here is made up.

---

## Running it

```bash
npm install
npx expo start
```

Then press `i` for the iOS Simulator or `a` for the Android Emulator, or scan the QR code with Expo Go.

To check that the types compile, including the deliberate token mistakes in `src/theme.check.ts`:

```bash
npm run typecheck
```

### Where things live

```
src/
  app/
    _layout.tsx        Stack navigator and screen titles
    index.tsx          home screen, links to the four tasks
    task-1.tsx         ScrollView vs FlatList with mount timer
    task-2.tsx         header, scroll body, fixed footer
    task-3.tsx         platform shadow card
    task-4.tsx         token showcase
  components/
    list-row.tsx       the one row both lists share (React.memo, fixed height)
    use-mount-timer.ts mount timer hook
    app-button.tsx     refactored to tokens
    badge.tsx          refactored to tokens
    section-header.tsx refactored to tokens
  theme.ts             design tokens
  theme.check.ts       compile time proof that bad token names fail
```

---

## Task 1: List performance

**What the screen does.** A toggle switches between two lists of the same 1,000 items. Both lists draw every item with the same `ListRow` component, so any difference comes from the list, not the row. **Remount** rebuilds the current list from scratch so you can take a fresh reading.

**Keeping it fair**

- `ListRow` is wrapped in `React.memo` and is always 64 px tall (`ROW_HEIGHT`).
- `renderItem`, `keyExtractor` and `getItemLayout` are declared once at module level. An inline arrow would be a new function on every render, and `React.memo` would never get to skip a row.
- `getItemLayout` hands FlatList each row's height and position, so it never measures rows. That only works because every row is the same height. The React Native docs describe it as an optimization for fixed size items and a big performance gain for lists of several hundred items.
- Both list components are memoized and get stable callbacks, so saving a timing doesn't re-render 1,000 rows.

**Why scroll FPS alone is the wrong comparison.** ScrollView scrolling runs on the main (UI) thread, so a ScrollView with 1,000 children can still scroll at a smooth 60 FPS. What it really costs is up front: it renders and mounts all 1,000 rows at once, holds them in memory, and keeps the JS thread busy doing it. FlatList only mounts the rows near the screen and adds more as you scroll. The fair comparison therefore looks at three numbers together: mount time, UI thread FPS and JS thread FPS.

**Mount timer.** `useMountTimer` stamps `performance.now()` on the list's first render. After React commits the list, it takes two readings and shows both on screen:

- **First frame**, from `requestAnimationFrame`: the list is on screen and usable.
- **JS idle**, from `requestIdleCallback`: the JS thread has nothing left to do. FlatList keeps rendering off screen batches after its first paint, so its idle time includes that background work. ScrollView does all its work before the first frame.

Reading both stops the comparison from being skewed either way. FlatList gets on screen much faster, but it keeps the JS thread a little busy afterwards.

> **Change from the brief:** the brief asked for `InteractionManager.runAfterInteractions`. React Native 0.88 has removed `InteractionManager` from core. In dev mode, touching it throws `"InteractionManager has been removed from react-native core... use 'requestIdleCallback' instead."` So the timer uses `requestIdleCallback`, the replacement the error message names. This is documented in `src/components/use-mount-timer.ts`.

### How to measure

1. Open the Dev Menu: `Cmd + D` in the iOS Simulator, `Cmd + M` (Mac) or `Ctrl + M` in the Android Emulator, or shake a real phone.
2. Choose **Show Perf Monitor**.
3. Read two numbers off it:
   - **UI** is the main thread frame rate. This is the one that drives scrolling and touch.
   - **JS** is the JavaScript thread frame rate. React rendering and your own code run here.
4. 60 FPS gives each frame 16.67 ms (1000 / 60). Any frame that takes longer is dropped, and the counter falls.
5. On the Task 1 screen, pick a list, tap **Remount**, and write down both readings shown at the top (first frame and JS idle).
6. Fling the list hard from top to bottom a few times. Note the lowest UI and JS readings you see.
7. Repeat for the other list, then do the whole run on the other platform.

> Take readings in a release build if you can (`npx expo run:ios --configuration Release` or `npx expo run:android --variant release`). Dev mode adds overhead that inflates every number. Note which mode you used under the table.

### Results

> **TODO (you):** fill this in from your own runs. Leave a cell empty rather than guessing.

| Platform | List | Mount, first frame (ms) | Mount, JS idle (ms) | UI FPS, fast scroll | JS FPS, fast scroll |
| --- | --- | --- | --- | --- | --- |
| iOS | ScrollView | 420 to 517 (runs: 453, 517, 503, 420, 486) | same as first frame | 60 | 60 |
| iOS | FlatList | 8 to 70 (runs: 8, 15, 30, 70) | same as first frame | 60 | 53 (lowest seen) |
| Android | ScrollView | | | | |
| Android | FlatList | | | | |

Device and OS used: iOS rows from an iPhone 15 Plus, iOS 27.2.1, running in Expo Go. Android: ____________________
Build mode (dev or release): dev (Expo Go)

FPS values come from a screen recording of hard finger flings, read frame by frame. The JS figure is the lowest value seen in those frames.

**What the numbers show (iOS so far):** both lists kept the UI thread at 60 FPS during fast flings, so scroll smoothness alone can't separate them. ScrollView's scroll is handled by the native scroll view on the main thread, and every row is already built, so it barely uses the JS thread while you scroll. The difference shows in mount time. ScrollView spends roughly 420 to 520 ms building all 1,000 rows before anything appears. FlatList is on screen in 8 to 70 ms because it only builds the rows near the viewport. FlatList pays for that later: it renders new rows on the JS thread as you scroll, which is why its JS rate dipped to 53 FPS while ScrollView's stayed at 60.

Android: ____________________ (TODO, add once the emulator runs are done)

### Screenshots

> **TODO (you):** add one screenshot per list per platform, with the Perf Monitor visible.

| | ScrollView | FlatList |
| --- | --- | --- |
| iOS, after mount | <img src="screenshots/task1-ios-scrollview.jpg" width="220"> | <img src="screenshots/task1-ios-flatlist.jpg" width="220"> |
| iOS, fast scroll (frames from the screen recording) | <img src="screenshots/task1-ios-scrollview-fastscroll.jpg" width="220"> | <img src="screenshots/task1-ios-flatlist-fastscroll.jpg" width="220"> |
| Android | TODO `screenshots/task1-android-scrollview.png` | TODO `screenshots/task1-android-flatlist.png` |

---

## Task 2: Flexbox layout

This is the midsemester home screen from the SEN313 Figma, rebuilt with flexbox only. The original midsemester build placed every block with `position: "absolute"` and pixel offsets. This version uses none, so it adapts to any screen height.

| Part | What it holds | Style | Why |
| --- | --- | --- | --- |
| Screen (parent) | everything | `flex: 1`, `flexDirection: "column"` | fills the screen and stacks its children top to bottom |
| Header | back and info icons | `height: 48`, no `flex` | keeps its own height |
| Body (`ScrollView`) | total investment card, map, Available Stocks, Active investments | `flex: 1` on `style` | takes all the height the header and footer leave, and scrolls |
| Footer | Home, Energy, Invest, Feed menu | padding only, no `flex` | sizes to its content and stays pinned at the bottom because it comes after the body |

Inside the body, rows use `flexDirection: "row"` with `gap`, and the two cards in each row use `flex: 1`, so they split the width evenly. In the original, the plant image hung over the top of the total card through absolute positioning. Here a negative `marginTop` does the same job and keeps it in the flex flow.

**The common mistake.** `flex: 1` goes on the ScrollView's `style`, not on its `contentContainerStyle`. `style` sizes the scroll window. `contentContainerStyle` sizes what scrolls inside it. With `flex: 1` there, the content is held to the window's height, so there is nothing left to scroll. In `task-2.tsx` the content container only gets padding and gap.

The colors on this screen are the midsemester design's own (`MID` in `task-2.tsx`), not the lab theme, because the task is to recreate that screen.

iOS, with the body scrolled and the footer still in place:

<img src="screenshots/task2-ios.jpg" width="220">

> **TODO (you):** add `screenshots/task2-android.png`.

---

## Task 3: Platform styling

One card, with the correct shadow props for each platform. This follows the current React Native docs:

| Prop | iOS | Android |
| --- | --- | --- |
| `shadowOffset`, `shadowOpacity`, `shadowRadius` | yes | no, iOS only |
| `elevation` | no | yes, Android only |
| `shadowColor` | yes | only on API 28 (Android 9) and up |
| `boxShadow` | yes | yes, New Architecture only (RN 0.76+) |

**Main answer: `Platform.select`.** The branching sits in one function, `platformShadow` in `src/theme.ts`, and the card uses its output through `elevation.card`. On Android the version is checked too: from API 28 it sends `elevation` plus `shadowColor`, and below that `elevation` alone.

**Alternative: `boxShadow`.** The second card uses a single CSS style string instead. It is the more capable option (spread, inset, several layers), but it needs the New Architecture. The docs still recommend the platform shadow props for a plain shadow, because those map straight to the native APIs. That trade-off is written as a comment above the card in `task-3.tsx`.

**Proof on screen.** The top of the screen prints the branch running on that device, for example `iOS branch: shadowColor, shadowOffset, shadowOpacity, shadowRadius` or `Android API 35 branch: elevation + shadowColor`, along with `Platform.OS` and `Platform.Version`. Every screenshot therefore shows which branch produced the shadow.

iOS, showing `iOS branch: shadowColor, shadowOffset, shadowOpacity, shadowRadius` on iOS 27.2.1:

<img src="screenshots/task3-ios.jpg" width="220">

> **TODO (you):** add `screenshots/task3-android.png` with the branch note visible.

---

## Task 4: Design token system

`src/theme.ts` has two layers:

1. **`palette` (private, not exported).** Names say what the color is: `indigo600`, `slate600`, `mint700`.
2. **Semantic tokens (exported).** Names say what the color is for: `textPrimary`, `textSecondary`, `surface`, `accent`, `onAccent`, `success`, `danger`, and so on. Components import only these.

Next to color it defines `spacing` (4 point scale: 0, 4, 8, 12, 16, 24, 32), `radius`, `typography` and `elevation`.

**Types.** Every object ends in `as const`, so `spacing.lg` has the type `16`, not `number`. Derived types are exported: `ColorToken`, `SpacingToken`, `RadiusToken`, `TypographyToken`, `ElevationToken`. `src/theme.check.ts` holds three lines that must fail to compile: a made-up color name, the wrong literal for a spacing step, and an attempt to reach the private palette. `npm run typecheck` passes only because each of those lines really is an error.

**Elevation token.** The Task 3 shadow logic lives inside the theme. Components write `...elevation.card` and never call `Platform.select` for a shadow themselves.

### Before and after

All three components used to hard code their values.

**AppButton, before**

```tsx
const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: 16, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  primary: { backgroundColor: "#4C4FD9" },
  primaryPressed: { backgroundColor: "#31338F" },
  secondary: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E3E6EB" },
  secondaryPressed: { backgroundColor: "#E4E6FF" },
  label: { fontSize: 14, lineHeight: 18, fontWeight: "600" },
});
// label color picked inline: primary ? "#FFFFFF" : "#4C4FD9"
```

**AppButton, after** (`src/components/app-button.tsx`)

```tsx
const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: spacing.lg, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  primary: { backgroundColor: color.accent },
  primaryPressed: { backgroundColor: color.accentPressed },
  secondary: { backgroundColor: color.surface, borderWidth: 1, borderColor: color.border },
  secondaryPressed: { backgroundColor: color.accentSoft },
  label: { ...typography.label },
});
// label color: primary ? color.onAccent : color.accent
```

**Badge, before**

```tsx
const TONES = {
  accent: { bg: "#E4E6FF", fg: "#4C4FD9" },
  success: { bg: "#DDF5E8", fg: "#1C7A4A" },
  warning: { bg: "#FCEFD2", fg: "#946210" },
  danger: { bg: "#FBE1E1", fg: "#B3262E" },
};
const styles = StyleSheet.create({
  pill: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  text: { fontSize: 12, lineHeight: 16, fontWeight: "500" },
});
```

**Badge, after** (`src/components/badge.tsx`). Each tone now names tokens, typed as `ColorToken`, so a misspelled token is a compile error:

```tsx
const TONES: Record<Tone, { bg: ColorToken; fg: ColorToken }> = {
  accent: { bg: "accentSoft", fg: "accent" },
  success: { bg: "successSoft", fg: "success" },
  warning: { bg: "warningSoft", fg: "warning" },
  danger: { bg: "dangerSoft", fg: "danger" },
};
const styles = StyleSheet.create({
  pill: { alignSelf: "flex-start", paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.pill },
  text: { ...typography.caption },
});
```

**SectionHeader, before**

```tsx
const styles = StyleSheet.create({
  wrap: { gap: 4, marginTop: 24, marginBottom: 8 },
  title: { fontSize: 18, lineHeight: 24, fontWeight: "600", color: "#14171C" },
  hint: { fontSize: 15, lineHeight: 21, color: "#555E6B" },
});
```

**SectionHeader, after** (`src/components/section-header.tsx`)

```tsx
const styles = StyleSheet.create({
  wrap: { gap: spacing.xs, marginTop: spacing.xl, marginBottom: spacing.sm },
  title: { ...typography.heading, color: color.textPrimary },
  hint: { ...typography.body, color: color.textSecondary },
});
```

The screens look exactly the same as before. The difference is that a color, gap or font size now changes in one place.

iOS:

<img src="screenshots/task4-ios.jpg" width="220"> <img src="screenshots/task4-ios-2.jpg" width="220">

> **TODO (you):** add `screenshots/task4-android.png`.

---

## Your checklist before submitting

- [x] Task 1 iOS mount times
- [x] Task 1 iOS FPS while flinging
- [ ] Task 1 Android rows
- [x] Task 1 iOS screenshots (2)
- [ ] Task 1 Android screenshots (2) with the Perf Monitor showing
- [x] Task 2 iOS screenshot
- [ ] Task 2 Android screenshot
- [x] Task 3 iOS screenshot
- [ ] Task 3 Android screenshot
- [x] Task 4 iOS screenshots
- [ ] Task 4 Android screenshot
- [ ] `npm run typecheck` passes
