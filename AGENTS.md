# SampleProjectForUnity Instructions


## Start Here

Follow the user's instructions and preserve existing changes. Use this file to select the source documents relevant to the task.

| When to read | Sources |
| --- | --- |
| Finding how features and documents fit together | [Project introduction](docs/documentation/00-start.md) and [document map](docs/documentation/30-document-map.md) |
| Writing or changing C# | [Naming](docs/documentation/02-naming.md), [functions](docs/documentation/03-functions.md), [classes](docs/documentation/12-class.md), [structs](docs/documentation/13-struct.md), [enums](docs/documentation/18-enum.md), and [comments and formatting](docs/documentation/17-comments-format.md) as applicable |
| Changing events | Read [events](docs/documentation/19-events.md) before editing the feature |
| Implementing a buff, a skill, or HUD behavior | [Buffs](docs/documentation/14-buff.md), [skills](docs/documentation/15-skill.md), or [HUD](docs/documentation/16-hud.md) |
| Planning or checking Unity work | [Unity work rules](docs/documentation/04-unity.md) and [work and verification](docs/documentation/06-workflow.md) |
| Updating the documentation | [Refresh procedure](docs/documentation/10-updating.md) and [last recorded revision](docs/documentation/11-update-history.md) |

- 지침 경로가 불명확하면 문서는 `node tools/project-search.mjs docs "<검색어>"`, 구현 파일과 자산은 `node tools/project-search.mjs files "<검색어>"`로 찾습니다.

## Code and Verification

- Prefer Korean commit messages. Preserve code identifiers, product names, and other proper names in their original form.
- Place Unity lifecycle methods such as `Awake`, `OnEnable`, `Start`, `Update`, `LateUpdate`, `OnDisable`, and `OnDestroy` at the top of the methods section. Place custom methods and callbacks such as `OnEquippedWeaponChanged` below them.
- Keep ordinary-length calls on one line. Write an XML `summary` in three lines. Use Korean declarative comments in the “~한다.” style to describe the contract and reasoning.
- Write `if` and `else` as multiline blocks. Always use braces, including for a one-line body. Write `switch` across multiple lines and use braces for every `case` and `default` body. Put braces on their own lines, and write the label, body, and `break` or `return` on separate lines.
- Verify claims using source, configuration, and execution. Mark unverified items as `미확인`. Remove temporary generation, configuration, and verification scripts and tools when finished, including their Unity `.meta` files and empty temporary folders. Preserve existing files and results that must be kept.

## Documentation

- Follow the [documentation requirements](docs/documentation/10-updating.md). Documentation-only refreshes require no automatic commit or game code changes.

<!-- 문서 관계도
상위 문서: 없음 (루트)
문서 역할: Project instructions
하위 문서 1: docs/documentation/00-start.md
문서 역할 1: Documentation entry point
하위 문서 2: docs/documentation/01-project.md
문서 역할 2: Folders and shared systems
하위 문서 3: docs/documentation/06-workflow.md
문서 역할 3: Planning and verification sequence
하위 문서 4: docs/documentation/21-process-diagrams.md
문서 역할 4: High-level flow · planned
하위 문서 5: docs/documentation/08-features.md
문서 역할 5: Implemented features and source references
하위 문서 6: docs/documentation/02-naming.md
문서 역할 6: Naming and code conventions
하위 문서 7: docs/documentation/10-updating.md
문서 역할 7: Source, verification, and publishing
하위 문서 8: docs/documentation/30-document-map.md
문서 역할 8: 주제별 가이드를 관계도에서 찾아 원문을 엽니다.
하위 문서 9: README.md
문서 역할 9: 프로젝트 소개와 문서 진입점을 확인합니다.
-->

#AGENTS #프로젝트-지침 #문서-라우팅 #문서-검색 #프로젝트-파일-검색 #Unity #SampleProjectForUnity-Instructions #Start-Here #Code-and-Verification #Documentation
