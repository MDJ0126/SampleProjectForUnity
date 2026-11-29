# 유틸리티 · 에디터

- **싱글톤 · 일반 클래스용**: 공용 인스턴스 관리\
  [SingletonBehaviour.cs](../../Assets/Scripts/Utils/SingletonBehaviour.cs), [Singleton.cs](../../Assets/Scripts/Utils/Singleton.cs)
- **오브젝트 풀 · 코루틴 캐시**: 오브젝트와 대기 명령 재사용\
  [ObjectPool.cs](../../Assets/Scripts/Utils/ObjectPool.cs), [YieldInstructionCache.cs](../../Assets/Scripts/Utils/YieldInstructionCache.cs)
- **공통 도구 · 지면 타일링**: 카메라·레이어·확률·오브젝트 검색, 텍스처 크기 조절\
  [Utils.cs](../../Assets/Scripts/Utils/Utils.cs), [GroundTiling.cs](../../Assets/Scripts/Common/GroundTiling.cs)
- **읽기 전용 · 표시 이름**: 인스펙터 속성 표시 보조\
  [ReadOnlyAttribute.cs](../../Assets/Scripts/Etc/ReadOnlyAttribute.cs), [DisplayNameAttribute.cs](../../Assets/Scripts/Etc/DisplayNameAttribute.cs)
- **카메라 핸들 · 빙의 단축키**: 씬 뷰 카메라 편집, 캐릭터 제어 테스트\
  [SpringArmEditor.cs](../../Assets/Scripts/Editor/SpringArmEditor.cs), [PlayerController.cs](../../Assets/Scripts/InGame/Object/PlayerController.cs)

README의 개발된 기능 목록을 옮긴 문서입니다. 실제 실행은 미확인입니다.

## 문서 관계

- 상위 문서: [구현 기능과 소스](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/08-features.md)
- 문서 역할: Development tools and shared modules
- 하위 문서 1: [AI 모델 통신과 호출 제한](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/28-agent-models.md)
- 문서 역할 1: Model requests and game-specific interpretation
- 하위 문서 2: [로컬 음성 입력용 WAV 변환](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/docs/documentation/29-wave-encoding.md)
- 문서 역할 2: Shared audio-input encoding
- 하위 문서 3: [스텐실 외곽선](https://github.com/MDJ0126/SampleProjectForUnity/blob/main/Assets/Shaders/StencilOutline.md)
- 문서 역할 3: 스텐실 외곽선 셰이더의 적용과 설정을 확인합니다.

#유틸리티 #에디터-툴 #공용-모듈 #유틸리티-에디터
