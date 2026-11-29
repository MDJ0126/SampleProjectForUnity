# 네이밍 컨벤션

| 대상 | 규칙 | 예 |
| --- | --- | --- |
| Class·프로퍼티·함수 | PascalCase | PlayerController, IsMoving, SetOwner |
| private 필드 | _camelCase | _owner |
| public·protected 필드, 인자·지역 변수 | camelCase | owner, deltaTime |
| bool | is·has·can 접두사 | _isMoving, IsMoving, CanJump |
| interface | i + PascalCase | iManager |
| enum | e + PascalCase | eBuffType |
| 상수 | UPPER_SNAKE_CASE | GROUND_STICK_SPEED |

4칸 들여쓰기, 다음 줄 중괄호를 사용합니다.

## bool 이름 예시

```csharp
private bool _isMoving;
public bool isMoving;
public bool IsMoving { get; private set; }

public bool CanJump()
{
    return _isMoving;
}
```

이 예시는 이름 형태를 설명합니다. 실제 점프 조건을 뜻하지 않습니다.

기존 예외는 보존합니다: Initalize, PawnInfoAnchor, private Inspector 필드. 이름 변경 전 호출부·override·씬·프리팹을 확인합니다. 네임스페이스는 주변 코드에 맞춥니다.

## C# 작성 규칙

- Place Unity lifecycle methods such as `Awake`, `OnEnable`, `Start`, `Update`, `LateUpdate`, `OnDisable`, and `OnDestroy` at the top of the methods section. Place custom methods and callbacks such as `OnEquippedWeaponChanged` below them.
- Keep ordinary-length calls on one line. Write an XML `summary` in three lines. Use Korean declarative comments in the “~한다.” style to describe the contract and reasoning.
- Write `if` and `else` as multiline blocks. Always use braces, including for a one-line body. Write `switch` across multiple lines and use braces for every `case` and `default` body. Put braces on their own lines, and write the label, body, and `break` or `return` on separate lines.

## 문서 관계

- 상위 문서: [프로젝트 소개](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/00-start.md)
- 문서 역할: Naming and code conventions
- 하위 문서 1: [Class 작성](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/12-class.md)
- 문서 역할 1: Responsibilities and state
- 하위 문서 2: [Function 작성](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/03-functions.md)
- 문서 역할 2: Inputs, failure, and state changes
- 하위 문서 3: [프로젝트 네이밍 컨벤션](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/NamingConvention.md)
- 문서 역할 3: C#과 Unity의 이름 규칙을 확인합니다.

#네이밍-컨벤션 #CSharp #명명-규칙 #코드-스타일 #bool-이름-예시 #Unity-생명주기 #XML-summary
