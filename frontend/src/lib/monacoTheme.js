/* Monaco editor theme matching the NerdLab palette.
   Pass `beforeMount={defineNerdlabTheme}` and `theme={NERDLAB_THEME}` to <Editor>. */

export const NERDLAB_THEME = "nerdlab";

export function defineNerdlabTheme(monaco) {
  monaco.editor.defineTheme(NERDLAB_THEME, {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "5f6472", fontStyle: "italic" },
      { token: "keyword", foreground: "c4a7ff" },
      { token: "string", foreground: "fbbf77" },
      { token: "number", foreground: "fbbf77" },
      { token: "type", foreground: "7dd3fc" },
      { token: "type.identifier", foreground: "7dd3fc" },
      { token: "identifier", foreground: "e6e8ee" },
      { token: "delimiter", foreground: "8a8f9c" },
      { token: "function", foreground: "c8f23d" },
    ],
    colors: {
      "editor.background": "#0a0c10",
      "editor.foreground": "#e6e8ee",
      "editorLineNumber.foreground": "#3a3f4b",
      "editorLineNumber.activeForeground": "#c8f23d",
      "editor.lineHighlightBackground": "#ffffff08",
      "editor.lineHighlightBorder": "#00000000",
      "editor.selectionBackground": "#c8f23d33",
      "editor.inactiveSelectionBackground": "#c8f23d1a",
      "editorCursor.foreground": "#c8f23d",
      "editorIndentGuide.background1": "#ffffff0d",
      "editorIndentGuide.activeBackground1": "#ffffff26",
      "editorWidget.background": "#11141b",
      "editorWidget.border": "#ffffff1f",
      "editorSuggestWidget.background": "#11141b",
      "editorSuggestWidget.selectedBackground": "#c8f23d22",
      "scrollbarSlider.background": "#ffffff14",
      "scrollbarSlider.hoverBackground": "#ffffff24",
    },
  });
}
