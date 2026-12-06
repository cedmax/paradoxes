/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-tailwindcss"],
  rules: {
    "at-rule-prelude-no-invalid": null,
    // `&` inside Tailwind @utility blocks is valid.
    "nesting-selector-no-missing-scoping-root": null,
    // Tailwind 4's CSS functions are valid inside any declaration value.
    "declaration-property-value-no-unknown": [
      true,
      { ignoreProperties: { "/.+/": ["/--spacing[(]/", "/--alpha[(]/"] } },
    ],
    // Hover and state styles are ordered by component, not by specificity;
    // reordering them to satisfy this rule would change the cascade.
    "no-descending-specificity": null,
  },
  overrides: [
    {
      files: ["**/*.astro"],
      extends: ["stylelint-config-html/astro"],
      rules: {
        "no-invalid-position-declaration": null,
        "custom-property-pattern": null,
        "selector-pseudo-class-no-unknown": [
          true,
          {
            ignorePseudoClasses: ["global"],
          },
        ],
      },
    },
  ],
}
