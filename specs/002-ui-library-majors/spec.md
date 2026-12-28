# Feature Specification: Several major versions of the component library

**Created**: 2026-12-29 | **Status**: Accepted by the owner on 2026-12-29

Component libraries publish a new major version every one to three years, and applications move to it at their own pace.
The login page should look like the application behind it before, during and after that move, and a fix of a page should
not have to be made once for each version.

## User Scenarios & Testing

### User Story 1 - Choose the jar that matches the application (Priority: P1)

An administrator finds, in one release, a jar for each supported major version of the component library, and sees from
its name which one it is.

**Independent Test**: the files of a release are named after the kit and the version of Keycloak, and the end-to-end
tests ran against each of them.

### User Story 2 - Move to the next major version (Priority: P1)

An administrator replaces the jar and restarts Keycloak. Nothing in the realms or the settings has to change.

**Independent Test**: every kit is built with the same theme name and passes the same end-to-end tests with the same
realm and settings.

### User Story 3 - Add a major version (Priority: P2)

A maintainer adds a folder and one entry in the tests. Pages, CI and the release workflow stay as they are.

**Independent Test**: a second kit, built from a pre-release of a library, installs beside the first one, and passes the
checks with `UI_KIT` as the only difference.

## Requirements

- **FR-001**: The theme has its own Semantic Versioning number; `docs/versioning.md` says what each part means.
- **FR-002**: Each major version of the library is one kit; two kits can be installed side by side.
- **FR-003**: Pages do not know which kit is used.
- **FR-004**: CI runs unit tests, builds and end-to-end tests for every kit, and a release contains the jars of all.
- **FR-005**: Dependency updates do not move a kit to the next major version of its library.

## Success Criteria

- **SC-001**: A fix of a page is one change in one file, whatever the number of kits.
- **SC-002**: Without a new kit, checks take no longer than before.
