# Implementation Plan: Several major versions of the component library

| Decision                                                 | Why, and what was not chosen                                                                             |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Kits side by side in one repository                      | Most of the code is shared. A branch for each major version would need every fix of a page once more     |
| Each kit is a package of a pnpm workspace                | Libraries have peer dependencies; aliases such as `npm:library@5` in one `package.json` mix them up      |
| React from the catalog of the workspace                  | The pages and the kit must use the same React                                                            |
| `#ui`, from "imports" in `package.json`, for the kit     | TypeScript, Vite and Node.js understand it without a shim; `UI_KIT` replaces it through an alias of Vite |
| One jar for each kit, not one jar with several themes    | A login page should not carry libraries it does not use, and the theme's name can stay                   |
| Own version number, the library's in the name of the jar | With the library's number, a breaking change of the theme itself could not be shown                      |

`kits/kit.ts` chooses the kit for Vite, Vitest and the tests. CI lists the folders in `kits/` and runs its jobs for each.
