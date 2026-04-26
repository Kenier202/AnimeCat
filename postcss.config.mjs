// PostCSS config for Tailwind v4.
// Angular's @angular/build builder picks this up automatically from the project root.
// Without it, the @import "tailwindcss" in styles.css would not be processed.
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
