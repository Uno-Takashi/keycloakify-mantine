# Versions

## What the number means

The theme follows [Semantic Versioning](https://semver.org/) with its own number. It is not the number of the
component library: that one is in the name of the jar.

What must keep working from one version to the next is what an administrator writes down somewhere: the names and
values of the settings, the name of the theme in the admin console, the names of the jars, the supported versions of
Keycloak and of the component library, and the element ids and form fields of the pages.

| Change                                                                                                   | Number |
| -------------------------------------------------------------------------------------------------------- | ------ |
| A fix, or an update of a dependency that hardly shows                                                    | patch  |
| Another major version of the component library or of Keycloak, a new setting, a visible change of design | minor  |
| Something of the list above is removed or renamed, such as the jar for an old major version              | major  |

## Several major versions of the component library

Each major version is a kit of its own, a folder in `kits/`, and gives its own jars:
`keycloakify-<kit>-for-keycloak-<versions>.jar`. All kits share the pages, so a fix to a page reaches every jar of a
release.

- The theme has the same name in Keycloak in every jar. To move to the next major version, replace the jar and restart
  Keycloak; the realms stay as they are. For the same reason only one of the jars can be installed at a time.
- The newest major version and the one before it are supported. The older one leaves with the next major version of the
  theme, once its library is no longer maintained.
- A kit is added when its library is released, not for alpha or beta versions, and never for major versions older than
  the first one the theme had.
- If two major versions cannot be built with the same version of React, the older one moves to a branch of its own.

## Adding a major version

1. Copy the folder of the newest kit in `kits/` under its new name, and change `name`, `description` and the versions in
   its `package.json`.
2. Add its entry to `tests/library.ts`, and run `pnpm install`.
3. With `UI_KIT=<folder>` in the environment, `pnpm dev`, `pnpm test`, `pnpm build-keycloak-theme` and `pnpm test:e2e`
   work on the new kit. [ui-kit.md](../specs/001-login-theme/contracts/ui-kit.md) says what it has to get right.
4. Point `#ui` in the root `package.json` to it: that is the kit used when `UI_KIT` is not set.
5. Add it to `README.md`, `docs/compatibility.md` and `CHANGELOG.md`. CI and the release find the folder by themselves.
