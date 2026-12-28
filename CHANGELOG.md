# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

## [1.0.0] - 2026-12-29

From this version on, the names of the jars, the settings and the theme only change with a new major version.

### Changed

- The names of the jars say the major version of Mantine: `keycloakify-mantine9-for-keycloak-26.jar` and
  `keycloakify-mantine9-for-keycloak-22-to-25.jar`. The theme's name in Keycloak stays the same.
- `docs/versioning.md` says what the version number means and which major versions of Mantine are supported.

## [0.1.0] - 2026-12-29

The first release.

### Added

- The 38 login pages of Keycloak, drawn with Mantine 9: no stylesheet of Keycloak's default theme is loaded.
- Light and dark colour schemes: the system's preference, a switch on the page, `?dark=true|false` from the
  application, or a scheme fixed by the administrator.
- Settings as environment variables of the Keycloak server: primary colour, corner radius, logo, layout with a
  picture beside the form, colour scheme.
- Marks of Keycloak's built-in identity providers.
- Storybook with every state Keycloakify describes for the login pages.
