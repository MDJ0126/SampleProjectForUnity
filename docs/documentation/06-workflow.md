# 작업과 검증 절차

1. AGENTS.md와 관련 문서만 읽습니다.
2. git status로 사용자 변경을 확인합니다.
3. 수정 대상과 호출부·상속·설정을 확인합니다.
4. 필요한 범위만 수정하고 적합한 검증을 합니다.
5. 변경 내용·검증·미확인을 보고합니다.

사용자 변경을 보존합니다. API·직렬화 이름을 일괄 변경하지 않습니다. 규칙이 바뀌면 Markdown도 수정하고 HTML을 다시 만듭니다.

최신화는 [갱신 매뉴얼](10-updating.md)을 따릅니다.

## 작업 공통 규칙

Follow user instructions and preserve existing changes.

- Prefer Korean commit messages. Preserve code identifiers, product names, and other proper names in their original form.

- Verify claims using source, configuration, and execution. Mark unverified items as `미확인`. Remove temporary generation, configuration, and verification scripts and tools when finished, including their Unity `.meta` files and empty temporary folders. Preserve existing files and results that must be kept.

## 문서 관계

- 상위 문서: [프로젝트 소개](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/00-start.md)
- 문서 역할: Planning and verification sequence
- 하위 문서 1: [Unity 작업 기본 규칙](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/04-unity.md)
- 문서 역할 1: Editor and asset workflow
- 하위 문서 2: [예제 찾아보기](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/05-examples.md)
- 문서 역할 2: Examples and writing templates

#작업-계획 #QA #검증 #작업-순서 #작업과-검증-절차 #커밋-메시지 #검증-근거
