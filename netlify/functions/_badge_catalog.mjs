// Generated from TAKY BADGE/runtime/TAKY_BADGE_MATCHER_EVIDENCE_MATRIX_V2.json (2026-10-02.22) + Snap-Pop
// data/badge-catalog-ui-current.json (2026-10-02.4); 054 uses its bridge contract HIDE_VERIFIED_SAME_TARGET_IMPROVEMENT_V1.
// 60 badges, art = badges/art/NNN.webp (512 WebP from the CURRENT_60_V1 shards, SHA-checked).
// Matching is the exact tuple app_id/event_family/behavior_code/source_contract_id.
export const BADGE_CATALOG = Object.freeze([
 {
  "slot": 1,
  "badge_id": "BDG-DRAFT-001",
  "title": "이불 왕국 탈출기",
  "detail": "침대와 평화 협상에 성공한 작은 탐험가.",
  "category": "POCKET",
  "nature": "스스로",
  "art": "001.webp",
  "art_sha256": "38a56509518ab8c3e82fd6dd89a5f37fe9a318139418302f30f670c224dec711",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_START",
   "behavior_code": "EARLY_START",
   "source_contract_id": "READY_EARLY_START_BOUNDARY_V1"
  }
 },
 {
  "slot": 2,
  "badge_id": "BDG-DRAFT-002",
  "title": "알람보다 한발 먼저",
  "detail": "첫 출발 신호를 스스로 보냈다.",
  "category": "POCKET",
  "nature": "스스로",
  "art": "002.webp",
  "art_sha256": "ebeeedc9138d553c437a1ec6afd8c934afaf0f30290cd715ef17958386479ebb",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_START",
   "behavior_code": "ALARM_RESPONSE",
   "source_contract_id": "READY_AUTHORITATIVE_ALARM_RESPONSE_V1"
  }
 },
 {
  "slot": 3,
  "badge_id": "BDG-DRAFT-003",
  "title": "한 입 먹고 한 칸",
  "detail": "아주 작은 아침 작전부터 가볍게 시작.",
  "category": "POCKET",
  "nature": "스스로",
  "art": "003.webp",
  "art_sha256": "50bc69bdccb0c640d0ec75da77defbe021f33ed8f0f17780c4ed43a740e08900",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "MICRO_TASK_COMPLETE",
   "source_contract_id": "READY_PRE_MEAL_MICRO_COMPLETE_V1"
  }
 },
 {
  "slot": 4,
  "badge_id": "BDG-DRAFT-004",
  "title": "밥심으로 2라운드",
  "detail": "잠깐 쉬고 다시 시작한 둘째 출발.",
  "category": "POCKET",
  "nature": "복귀·재도전",
  "art": "004.webp",
  "art_sha256": "41f867301ba3a7f15c0c223891754ffd1032b1aad13589fa4b429f361a26ab8b",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "POST_MEAL_RESTART",
   "source_contract_id": "READY_POST_MEAL_RESTART_V1"
  }
 },
 {
  "slot": 5,
  "badge_id": "BDG-DRAFT-005",
  "title": "신발끈은 이미 출발했다",
  "detail": "준비를 마치고 내 속도로 출발.",
  "category": "FIELD",
  "nature": "목표도달",
  "art": "005.webp",
  "art_sha256": "ac86fa7fc3f5153520f4dd0baf18fe6156647207cf9808543e5ebbf1a2a39242",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "PREPARATION_COMPLETE",
   "source_contract_id": "READY_PREPARATION_TO_START_V1"
  }
 },
 {
  "slot": 6,
  "badge_id": "BDG-DRAFT-006",
  "title": "잃어버린 분을 찾습니다",
  "detail": "빈틈을 찾아 나만의 작전을 끼워 넣었다.",
  "category": "POCKET",
  "nature": "계획·조절",
  "art": "006.webp",
  "art_sha256": "a1820fa5313369255ab8303c1f8517e20af3ffc6d5ef5e02819ca436601ddac3",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "TIME_CREATION",
   "behavior_code": "SELF_START_IN_FREE_WINDOW",
   "source_contract_id": "READY_FREE_WINDOW_SELF_START_V1"
  }
 },
 {
  "slot": 7,
  "badge_id": "BDG-DRAFT-007",
  "title": "시계의 비밀 주머니",
  "detail": "숨은 여유를 발견한 시간 탐험가.",
  "category": "FIELD",
  "nature": "계획·조절",
  "art": "007.webp",
  "art_sha256": "c0f3a844b85c7fbb7b031b03b291f841781bf7b63e45f5de60a6cc040ff16e2a",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "TIME_CREATION",
   "behavior_code": "TIME_CREATION_EXTRA",
   "source_contract_id": "READY_CHILD_EXTRA_TIME_EXECUTION_V1"
  }
 },
 {
  "slot": 8,
  "badge_id": "BDG-DRAFT-008",
  "title": "한 개는 덤입니다",
  "detail": "마음이 남은 날의 작은 추가 작전.",
  "category": "POCKET",
  "nature": "추가도전·성장",
  "art": "008.webp",
  "art_sha256": "78fde23e8a2bb380b25677de2627d7471779962670402ac72f0b91a95d00fed1",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "EXTRA_TASK",
   "behavior_code": "VOLUNTARY_EXTRA_AFTER_REQUIRED_COMPLETE",
   "source_contract_id": "READY_VOLUNTARY_EXTRA_CHOICE_V1"
  }
 },
 {
  "slot": 9,
  "badge_id": "BDG-DRAFT-009",
  "title": "아무도 안 시켰는데요?",
  "detail": "부탁받기 전에 스스로 선택한 첫걸음.",
  "category": "POCKET",
  "nature": "스스로",
  "art": "009.webp",
  "art_sha256": "f1e5a1a9328efe83ae4660a032dd5961eea9e9b7981d266b887a6c9f2d324c9a",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_START",
   "behavior_code": "BEFORE_PROMPT",
   "source_contract_id": "READY_AUTHORITATIVE_PROMPT_LEDGER_V1"
  }
 },
 {
  "slot": 10,
  "badge_id": "BDG-DRAFT-010",
  "title": "말보다 빠른 발자국",
  "detail": "생각을 시작으로 이어 붙인 순간.",
  "category": "FIELD",
  "nature": "스스로",
  "art": "010.webp",
  "art_sha256": "f3c1f2a37238f989e351d30ff9267756f27360ecb920fc9ec23d29fa30e70da2",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_START",
   "behavior_code": "RESPONSIVE_START",
   "source_contract_id": "READY_NAMED_PROMPT_RESPONSE_START_V1"
  }
 },
 {
  "slot": 11,
  "badge_id": "BDG-DRAFT-011",
  "title": "내 작전, 내가 결재",
  "detail": "스스로 고른 계획을 자기 언어로 정했다.",
  "category": "POCKET",
  "nature": "스스로",
  "art": "011.webp",
  "art_sha256": "828ce06cb4e6a7ea4b5864a387a27338396b4c61872210a88e0cba13723f28b2",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_CHOICE",
   "behavior_code": "SELF_CHOICE",
   "source_contract_id": "READY_EXPLICIT_TASK_SWITCH_V1"
  }
 },
 {
  "slot": 12,
  "badge_id": "BDG-DRAFT-012",
  "title": "연필 참모총장",
  "detail": "하고 싶은 순서를 직접 짜 본 날.",
  "category": "FIELD",
  "nature": "계획·조절",
  "art": "012.webp",
  "art_sha256": "979f009a56601529592c94ebb05e478399777fe41e3edd9f0206cd1c7f1705a2",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_PLANNING",
   "behavior_code": "SELF_PLANNED_SEQUENCE",
   "source_contract_id": "READY_CHILD_SEQUENCE_PLAN_V1"
  }
 },
 {
  "slot": 13,
  "badge_id": "BDG-DRAFT-013",
  "title": "한 칸 집중 본부",
  "detail": "눈앞의 한 과제에 시선을 모은 순간.",
  "category": "FIELD",
  "nature": "집중·몰입",
  "art": "013.webp",
  "art_sha256": "474eed1496dfea35106cff42c75df1ac0edf1a57a3fd75678fa58dd2c71547ba",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "FOCUS",
   "behavior_code": "SINGLE_TASK_FOCUS",
   "source_contract_id": "READY_EXPLICIT_SINGLE_TASK_FOCUS_V1"
  }
 },
 {
  "slot": 14,
  "badge_id": "BDG-DRAFT-014",
  "title": "번개도 검토했습니다",
  "detail": "빠르게 끝낸 뒤에도 중요한 점을 살폈다.",
  "category": "EXPEDITION",
  "nature": "목표도달",
  "art": "014.webp",
  "art_sha256": "70828a8ba809fcc7aeb68a44e805d229764a3db77afcd5740981f7ba1d8660ba",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "FAST_COMPLETE_WITH_CHECK",
   "source_contract_id": "READY_FAST_COMPLETE_WITH_CHECK_V1"
  }
 },
 {
  "slot": 15,
  "badge_id": "BDG-DRAFT-015",
  "title": "거북이의 정밀 탐험",
  "detail": "속도보다 방향과 확인을 선택한 날.",
  "category": "FIELD",
  "nature": "목표도달",
  "art": "015.webp",
  "art_sha256": "5148616551104ddf02c72e2c6bb219b0bfec96f5be58f5c884c41c059ee259a7",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "ACCURACY_COMPLETE",
   "source_contract_id": "READY_CAREFUL_OVERRUN_COMPLETE_V1"
  }
 },
 {
  "slot": 16,
  "badge_id": "BDG-DRAFT-016",
  "title": "한 칸의 반란",
  "detail": "한 번에 다 하지 않아도 쌓이는 전진.",
  "category": "POCKET",
  "nature": "목표도달",
  "art": "016.webp",
  "art_sha256": "72acd38c42de28f173d7798fd12dd2680662022bb7402228fc59808062d2dfce",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "CHILD_CHUNKED_TASK_COMPLETE",
   "source_contract_id": "READY_CHILD_CHUNKED_TASK_V1"
  }
 },
 {
  "slot": 17,
  "badge_id": "BDG-DRAFT-017",
  "title": "끝판왕은 마지막 한 칸",
  "detail": "어려웠던 여정의 끝에서 만난 작은 도착.",
  "category": "EXPEDITION",
  "nature": "목표도달",
  "art": "017.webp",
  "art_sha256": "96427f5f0620f455e10cd347533115fe70eaff7fc2e0be92fb2b4dc034ebe034",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "PERSIST_TO_COMPLETE",
   "source_contract_id": "READY_PERSIST_TO_COMPLETE_V1"
  }
 },
 {
  "slot": 18,
  "badge_id": "BDG-DRAFT-018",
  "title": "불꽃은 조용히 탄다",
  "detail": "작은 집중을 스스로 지켜낸 순간.",
  "category": "FIELD",
  "nature": "집중·몰입",
  "art": "018.webp",
  "art_sha256": "cc1e9af1d49c69a38259d7d8b0c005667487c5471afad3eda4f500b5420a59c4",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "FOCUS",
   "behavior_code": "LONG_FOCUS",
   "source_contract_id": "READY_CHILD_SUSTAINED_FOCUS_V1"
  }
 },
 {
  "slot": 19,
  "badge_id": "BDG-DRAFT-019",
  "title": "머릿속은 대원정 중",
  "detail": "조용히 몰입한 자기만의 탐험 시간.",
  "category": "FIELD",
  "nature": "집중·몰입",
  "art": "019.webp",
  "art_sha256": "a5202b36e6f9927e231a96e4c51020688c043a859c996ae40ed9e302c8c0f0db",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "FOCUS",
   "behavior_code": "QUIET_IMMERSION",
   "source_contract_id": "READY_CHILD_QUIET_IMMERSION_V1"
  }
 },
 {
  "slot": 20,
  "badge_id": "BDG-DRAFT-020",
  "title": "집중 급류 탑승",
  "detail": "한 번 시작한 일이 자연스럽게 이어진 날.",
  "category": "FIELD",
  "nature": "집중·몰입",
  "art": "020.webp",
  "art_sha256": "941e2e77de1800497600613ce86e04f28aa196b101c719a4f4f5a51ff7916c3f",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_CHOICE",
   "behavior_code": "VOLUNTARY_NEXT_TASK_CONTINUE",
   "source_contract_id": "READY_VOLUNTARY_FLOW_CONTINUATION_V1"
  }
 },
 {
  "slot": 21,
  "badge_id": "BDG-DRAFT-021",
  "title": "집중이 귀가했습니다",
  "detail": "멀어진 마음을 다시 돌아오게 했다.",
  "category": "POCKET",
  "nature": "복귀·재도전",
  "art": "021.webp",
  "art_sha256": "555cc8d74dd8cb40a90c1f301ca64384b07f89d82f5313d9a75ed5198f926603",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "SELF_RETURN",
   "source_contract_id": "READY_EXPLICIT_PAUSE_RETURN_V1"
  }
 },
 {
  "slot": 22,
  "badge_id": "BDG-DRAFT-022",
  "title": "잠깐 외출한 집중 씨",
  "detail": "잠시 흐트러졌다가도 이어간 순간.",
  "category": "FIELD",
  "nature": "복귀·재도전",
  "art": "022.webp",
  "art_sha256": "5667c96d6fcd12fd3b2890327571fdfc3922dbee828ffbe51ec3c61979deabc3",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "FOCUS_RETURN",
   "source_contract_id": "READY_EXPLICIT_FOCUS_RETURN_V1"
  }
 },
 {
  "slot": 23,
  "badge_id": "BDG-DRAFT-023",
  "title": "흩어진 마음 수거함",
  "detail": "하나씩 다시 모아 과제로 돌아왔다.",
  "category": "FIELD",
  "nature": "복귀·재도전",
  "art": "023.webp",
  "art_sha256": "a6d9974759b6fca83d870e12ee7e440391a5ff0dc2ae6073ef646160f968ef30",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "SELF_NOTICE_RETURN",
   "source_contract_id": "READY_EXPLICIT_SELF_NOTICE_RETURN_V1"
  }
 },
 {
  "slot": 24,
  "badge_id": "BDG-DRAFT-024",
  "title": "오늘 한 조각 구조 완료",
  "detail": "어긋난 일정에서도 할 수 있는 것을 건졌다.",
  "category": "FIELD",
  "nature": "문제해결",
  "art": "024.webp",
  "art_sha256": "eb3d2d771e53d927f190384c011c3082cd42cdf43751f2d3dbb409c9f999eba2",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "HELP_USE",
   "behavior_code": "HELP_USED_AND_RESUMED",
   "source_contract_id": "SNAP_POP_HINT_TO_COMPLETION_V1"
  }
 },
 {
  "slot": 25,
  "badge_id": "BDG-DRAFT-025",
  "title": "SOS도 기술이다",
  "detail": "필요할 때 무전기를 켤 줄 아는 탐험가.",
  "category": "POCKET",
  "nature": "문제해결",
  "art": "025.webp",
  "art_sha256": "128cb80c773972815ab14018fe40b121041b9f9d5cc923ca9eb354ef8cc8c566",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "HELP_REQUEST",
   "behavior_code": "SELF_HELP_REQUEST",
   "source_contract_id": "SNAP_POP_HINT_REQUEST_V1"
  }
 },
 {
  "slot": 26,
  "badge_id": "BDG-DRAFT-026",
  "title": "이상한 건 못 지나쳐",
  "detail": "모르는 부분을 그냥 넘기지 않고 질문했다.",
  "category": "EXPEDITION",
  "nature": "실수·교정",
  "art": "026.webp",
  "art_sha256": "e98d3505a94ac11a0f5dca48abff3c6314be3c612c8e7283f6a006ad2c9a5c43",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "ERROR_DISCOVERY",
   "behavior_code": "SELF_ERROR_DISCOVERY",
   "source_contract_id": "SNAP_POP_CHILD_SELF_CORRECTION_V1"
  }
 },
 {
  "slot": 27,
  "badge_id": "BDG-DRAFT-027",
  "title": "실수 청소부",
  "detail": "틀렸던 흔적을 버리지 않고 다시 들여다봤다.",
  "category": "EXPEDITION",
  "nature": "실수·교정",
  "art": "027.webp",
  "art_sha256": "ca7b649319645c4083fa0ee85723624fe3080f806f6dfa5705a8882bec7dd2ed",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "ERROR_DISCOVERY",
   "behavior_code": "ERROR_REVIEW",
   "source_contract_id": "HIDE_EXPLICIT_RETRACE_REVIEW_V1"
  }
 },
 {
  "slot": 28,
  "badge_id": "BDG-DRAFT-028",
  "title": "수정이 나를 키웠다",
  "detail": "고친 흔적까지 내 탐험 지도가 된다.",
  "category": "FIELD",
  "nature": "실수·교정",
  "art": "028.webp",
  "art_sha256": "691f4c3cccd2544db0a23d423af10f581a5cb8d70f0d4886f0fe415acc157065",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "ERROR_CORRECTION",
   "behavior_code": "ERROR_CORRECTED_COMPLETE",
   "source_contract_id": "HIDE_RETRACE_CORRECTION_V1"
  }
 },
 {
  "slot": 29,
  "badge_id": "BDG-DRAFT-029",
  "title": "다시 누르는 용기",
  "detail": "한 번 더 하며 다른 길을 찾아간 날.",
  "category": "POCKET",
  "nature": "복귀·재도전",
  "art": "029.webp",
  "art_sha256": "cf234edd4f4c7f9d6aefc038bbcca4968f92cecd766763316a37ae53b549cb0d",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "RETRY",
   "behavior_code": "SELF_RETRY",
   "source_contract_id": "SNAP_POP_CHILD_REVISION_V1"
  }
 },
 {
  "slot": 30,
  "badge_id": "BDG-DRAFT-030",
  "title": "범인은 3번째 줄",
  "detail": "헷갈린 지점을 구체적으로 다시 찾았다.",
  "category": "EXPEDITION",
  "nature": "실수·교정",
  "art": "030.webp",
  "art_sha256": "95ef4edc8db0ca7e68354ce3712c8205455ac9dacf8f47377fd823e752bd654c",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "ERROR_ANALYSIS",
   "behavior_code": "ROOT_CAUSE_FOUND",
   "source_contract_id": "HIDE_ERROR_ARTIFACT_ROOT_CAUSE_V1"
  }
 },
 {
  "slot": 31,
  "badge_id": "BDG-DRAFT-031",
  "title": "퍼즐은 마지막에 웃는다",
  "detail": "중요한 연결을 스스로 알아본 순간.",
  "category": "FIELD",
  "nature": "문제해결",
  "art": "031.webp",
  "art_sha256": "2858289bd120aff2b6b053302540b34303c7e0e6e7de18404c80c7c3068c6993",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "BREAKTHROUGH",
   "behavior_code": "PERSISTENT_BREAKTHROUGH",
   "source_contract_id": "HIDE_BLOCKED_CONTINUE_SOLVE_V1"
  }
 },
 {
  "slot": 32,
  "badge_id": "BDG-DRAFT-032",
  "title": "머릿속 전구 긴급 점등",
  "detail": "어렵던 내용이 어느 순간 이어졌다.",
  "category": "EXPEDITION",
  "nature": "추가도전·성장",
  "art": "032.webp",
  "art_sha256": "216fb2352aa13f63ecd996bb9ac7fc8299b430d6a90da1bf8aade1c98c34f26e",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "CONCEPT_UNDERSTANDING",
   "behavior_code": "CONCEPT_UNDERSTANDING",
   "source_contract_id": "READY_CHILD_CONCEPT_EXPLANATION_V1"
  }
 },
 {
  "slot": 33,
  "badge_id": "BDG-DRAFT-033",
  "title": "잠깐! 생각 검문",
  "detail": "한 번 멈춘 덕분에 새 단서가 보였다.",
  "category": "POCKET",
  "nature": "실수·교정",
  "art": "033.webp",
  "art_sha256": "1559294cd5690de320bff207a04f1692feafb2aa2eb542a0968280df0d83c5b8",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "DEEP_THINKING",
   "behavior_code": "REFLECT_BEFORE_PROCEED",
   "source_contract_id": "READY_EXPLICIT_REFLECTION_V1"
  }
 },
 {
  "slot": 34,
  "badge_id": "BDG-DRAFT-034",
  "title": "두 번째 눈이 찾았다",
  "detail": "다시 확인하는 능력을 스스로 발휘했다.",
  "category": "POCKET",
  "nature": "실수·교정",
  "art": "034.webp",
  "art_sha256": "6656dd3093eed602dc98be4b460d5fd816c2df048eb82fb88edd2a04b46688dc",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "ERROR_CORRECTION",
   "behavior_code": "REREAD_CHECK",
   "source_contract_id": "READY_EXPLICIT_REREAD_CHECK_V1"
  }
 },
 {
  "slot": 35,
  "badge_id": "BDG-DRAFT-035",
  "title": "숫자의 알리바이",
  "detail": "계산의 흔적을 끝까지 추적한 탐정.",
  "category": "FIELD",
  "nature": "실수·교정",
  "art": "035.webp",
  "art_sha256": "1e2741e36ad66e6fef44c31034c8c7a12141fdee87620b9a41ddbcfd6f3f46ae",
  "matcher": {
   "app_id": "LEARNING_ENGINE_CORE",
   "event_family": "ERROR_CORRECTION",
   "behavior_code": "CALCULATION_CHECK",
   "source_contract_id": "LEARNING_VERIFIED_CALCULATION_CHECK_V1"
  }
 },
 {
  "slot": 36,
  "badge_id": "BDG-DRAFT-036",
  "title": "지우개는 퇴각하지 않는다",
  "detail": "수정은 포기가 아니라 다음 도전이다.",
  "category": "EXPEDITION",
  "nature": "실수·교정",
  "art": "036.webp",
  "art_sha256": "6d816519d38fcfdec35a222ebb3c27776cf28c38d47a1ae5053dd460b5646685",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "ERROR_CORRECTION",
   "behavior_code": "CORRECTION_COURAGE",
   "source_contract_id": "HIDE_RETRACE_CORRECTION_COURAGE_V1"
  }
 },
 {
  "slot": 37,
  "badge_id": "BDG-DRAFT-037",
  "title": "장고 끝에 지도 한 장",
  "detail": "답을 서두르지 않고 길을 살폈다.",
  "category": "EXPEDITION",
  "nature": "집중·몰입",
  "art": "037.webp",
  "art_sha256": "dba1c5c34964f14beb6787c21d43ffa796f761f8cbb24fc9acfbc236a8fc6692",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "DEEP_THINKING",
   "behavior_code": "DEEP_THINKING",
   "source_contract_id": "SNAP_POP_CHILD_REFLECTION_ARTIFACT_V1"
  }
 },
 {
  "slot": 38,
  "badge_id": "BDG-DRAFT-038",
  "title": "동굴에 답이 살고 있다",
  "detail": "고민 속에서 나만의 연결을 찾아냈다.",
  "category": "EXPEDITION",
  "nature": "집중·몰입",
  "art": "038.webp",
  "art_sha256": "b398d00fb925ad2dab2bfbf44d37e775dc7c02c18c57d5a34fe79feb636eea2e",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "DEEP_THINKING",
   "behavior_code": "DEEP_THINKING_PERSISTENCE",
   "source_contract_id": "SNAP_POP_REFLECTION_TO_COMPLETION_V1"
  }
 },
 {
  "slot": 39,
  "badge_id": "BDG-DRAFT-039",
  "title": "막다른 길의 뒷문",
  "detail": "막힘 뒤에 새로운 방법을 발견한 날.",
  "category": "EXPEDITION",
  "nature": "문제해결",
  "art": "039.webp",
  "art_sha256": "f4c0925c7b516cdefb9406bf363714fa633f8767831c16eb093208894413bb59",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "BREAKTHROUGH",
   "behavior_code": "BLOCK_RESOLVED",
   "source_contract_id": "READY_CHILD_STRATEGY_TO_COMPLETION_V1"
  }
 },
 {
  "slot": 40,
  "badge_id": "BDG-DRAFT-040",
  "title": "멈춤도 실력입니다",
  "detail": "멈춰야 할 때 잘 마무리한 경험.",
  "category": "POCKET",
  "nature": "계획·조절",
  "art": "040.webp",
  "art_sha256": "6c5c86f47078a577ce28ab23dd1df6d03f6bf9d73ce5dc249148f440f5400d7a",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_REGULATION",
   "behavior_code": "STOP_AT_RIGHT_TIME",
   "source_contract_id": "READY_EXPLICIT_STOP_AT_RIGHT_TIME_V1"
  }
 },
 {
  "slot": 41,
  "badge_id": "BDG-DRAFT-041",
  "title": "지도 밖으로 한 발",
  "detail": "계획보다 조금 더 살펴본 새로운 길.",
  "category": "EXPEDITION",
  "nature": "집중·몰입",
  "art": "041.webp",
  "art_sha256": "fbec031029234009db344b1353b57b2745abd8cb21f6ff9a8929f30e2c07e967",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_REGULATION",
   "behavior_code": "MEANINGFUL_OVERRUN",
   "source_contract_id": "READY_CHILD_MEANINGFUL_OVERRUN_V1"
  }
 },
 {
  "slot": 42,
  "badge_id": "BDG-DRAFT-042",
  "title": "시계 실종 사건",
  "detail": "몰입하다 시간의 흐름을 잊은 순간.",
  "category": "EXPEDITION",
  "nature": "집중·몰입",
  "art": "042.webp",
  "art_sha256": "a93c3ab87f5d855aec92c67d550e3c4197411cf27e66a77a914dfc528f0fb4d2",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "FOCUS",
   "behavior_code": "FLOW_IMMERSION",
   "source_contract_id": "SNAP_POP_CHILD_FLOW_IMMERSION_V1"
  }
 },
 {
  "slot": 43,
  "badge_id": "BDG-DRAFT-043",
  "title": "휴식 후 재접속",
  "detail": "충전한 뒤 자기 페이스로 돌아왔다.",
  "category": "FIELD",
  "nature": "복귀·재도전",
  "art": "043.webp",
  "art_sha256": "7fb9bc652f6a620b1b4407aad0cf36322cb6d0eae1dccf0c0594df6f271bfd2e",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "BREAK_RETURN",
   "source_contract_id": "READY_SCHEDULED_BREAK_RETURN_V1"
  }
 },
 {
  "slot": 44,
  "badge_id": "BDG-DRAFT-044",
  "title": "5분은 내가 지킨다",
  "detail": "크지 않아도 지킬 수 있는 시간을 지켰다.",
  "category": "POCKET",
  "nature": "복귀·재도전",
  "art": "044.webp",
  "art_sha256": "47d721ae716d678e19ff47fd203c5931595b87d388c8878881e9e626ede74dfa",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "TIMER_RETURN",
   "source_contract_id": "READY_BREAK_TIMER_RETURN_V1"
  }
 },
 {
  "slot": 45,
  "badge_id": "BDG-DRAFT-045",
  "title": "딴길은 다음에",
  "detail": "하고 싶던 딴짓보다 선택한 일로 돌아왔다.",
  "category": "FIELD",
  "nature": "계획·조절",
  "art": "045.webp",
  "art_sha256": "90b674cce3340b71e92dcb8fd475b4fe8a418819acfe3f4282bfe72b9ce36799",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_REGULATION",
   "behavior_code": "DISTRACTION_RESISTANCE",
   "source_contract_id": "READY_EXPLICIT_DISTRACTION_RESISTANCE_V1"
  }
 },
 {
  "slot": 46,
  "badge_id": "BDG-DRAFT-046",
  "title": "책상: 돌아온 주인",
  "detail": "다시 앉아 시작한 것만으로 생긴 변화.",
  "category": "POCKET",
  "nature": "복귀·재도전",
  "art": "046.webp",
  "art_sha256": "c1bc9119eeec0d8c823638974eb80c05a45160069b2a7321932bb51989c946d1",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "TASK_RESTART",
   "source_contract_id": "READY_EXPLICIT_TASK_RESTART_V1"
  }
 },
 {
  "slot": 47,
  "badge_id": "BDG-DRAFT-047",
  "title": "배낭의 질서 회복",
  "detail": "밀린 것을 조금씩 나눠 정돈한 날.",
  "category": "FIELD",
  "nature": "목표도달",
  "art": "047.webp",
  "art_sha256": "81349e35d6199751ff53b39ae7dcb0b7503bcfc07dbf60b7f71acc3e08673d6f",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "CARRY_OVER_COMPLETE",
   "source_contract_id": "READY_CARRY_OVER_COMPLETION_V1"
  }
 },
 {
  "slot": 48,
  "badge_id": "BDG-DRAFT-048",
  "title": "내일의 나에게 휴가를",
  "detail": "오늘 가능한 몫을 오늘 정리했다.",
  "category": "FIELD",
  "nature": "목표도달",
  "art": "048.webp",
  "art_sha256": "0897916130c667d2ccfd3f49b63e9f963f844cd06a68dffc3f168195b04e2ee2",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "SELF_CHECK_COMPLETE",
   "source_contract_id": "READY_WRAP_UP_SELF_CHECK_V1"
  }
 },
 {
  "slot": 49,
  "badge_id": "BDG-DRAFT-049",
  "title": "마무리의 깃털",
  "detail": "오늘의 작전을 기분 좋게 접었다.",
  "category": "POCKET",
  "nature": "목표도달",
  "art": "049.webp",
  "art_sha256": "486a218646e1432461ee9d9d170220e1676b3410a29a094427de5900b4605a55",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "GOAL_COMPLETE",
   "behavior_code": "MICRO_TASK_COMPLETE",
   "source_contract_id": "READY_EXPLICIT_MICRO_TASK_COMPLETE_V1"
  }
 },
 {
  "slot": 50,
  "badge_id": "BDG-DRAFT-050",
  "title": "큰 문부터 노크",
  "detail": "부담스럽던 과제를 스스로 먼저 살폈다.",
  "category": "EXPEDITION",
  "nature": "계획·조절",
  "art": "050.webp",
  "art_sha256": "f4fc2871c476c175128daf3268bca06e0cf43c95320377465b79b50f8adb7ddf",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_CHOICE",
   "behavior_code": "PRIORITIZE_HARD",
   "source_contract_id": "READY_CHILD_PRIORITY_CHOICE_V1"
  }
 },
 {
  "slot": 51,
  "badge_id": "BDG-DRAFT-051",
  "title": "작은 문부터 똑똑",
  "detail": "가벼운 출발을 전략으로 고른 날.",
  "category": "POCKET",
  "nature": "계획·조절",
  "art": "051.webp",
  "art_sha256": "93d41655a2d05fca8ff3a7d699404aa7d812cad161d52773c0e21ad3f9fd9089",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_CHOICE",
   "behavior_code": "WARM_START",
   "source_contract_id": "READY_CHILD_PRIORITY_CHOICE_V1"
  }
 },
 {
  "slot": 52,
  "badge_id": "BDG-DRAFT-052",
  "title": "열쇠는 하나가 아니지",
  "detail": "나에게 맞는 방법으로 문제를 다시 열었다.",
  "category": "FIELD",
  "nature": "문제해결",
  "art": "052.webp",
  "art_sha256": "a5b37787696027d99504adaf0510b38a4e38a289c8d3b304c3ebce2f3fcaa26e",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "STRATEGY_SWITCH",
   "behavior_code": "STRATEGY_SWITCH",
   "source_contract_id": "READY_CHILD_STRATEGY_SWITCH_V1"
  }
 },
 {
  "slot": 53,
  "badge_id": "BDG-DRAFT-053",
  "title": "말풍선의 연금술",
  "detail": "내 언어로 생각을 정리해 보여준 날.",
  "category": "EXPEDITION",
  "nature": "추가도전·성장",
  "art": "053.webp",
  "art_sha256": "6eef082287f59399f2578b4497266422c8c65c9069a72622d309cfa87fa31394",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_EXPLANATION",
   "behavior_code": "SELF_EXPLANATION",
   "source_contract_id": "READY_CHILD_SELF_EXPLANATION_V1"
  }
 },
 {
  "slot": 54,
  "badge_id": "BDG-DRAFT-054",
  "title": "어제의 나와 재회",
  "detail": "익숙해진 부분을 스스로 느낀 순간.",
  "category": "POCKET",
  "nature": "추가도전·성장",
  "art": "054.webp",
  "art_sha256": "0eefefb4fce433243700c742eb49cd6a471bee860b64c0bc53c167b81cc3c457",
  "matcher": {
   "app_id": "HIDE_SEEK",
   "event_family": "IMPROVEMENT",
   "behavior_code": "IMPROVEMENT",
   "source_contract_id": "HIDE_VERIFIED_SAME_TARGET_IMPROVEMENT_V1"
  }
 },
 {
  "slot": 55,
  "badge_id": "BDG-DRAFT-055",
  "title": "지도에 없던 보너스 스테이지",
  "detail": "예상 밖의 할 일을 차분히 살펴본 날.",
  "category": "SECRET",
  "nature": "추가도전·성장",
  "art": "055.webp",
  "art_sha256": "9ed351c336284ebb9c92a6c9433fbf31ba4051f59d7bb21b6dc3b12e9a33267c",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "EXTRA_TASK",
   "behavior_code": "VOLUNTARY_EXTRA",
   "source_contract_id": "SNAP_POP_BONUS_EXERCISE_V1"
  }
 },
 {
  "slot": 56,
  "badge_id": "BDG-DRAFT-056",
  "title": "계획표의 유연체조",
  "detail": "바뀐 일정을 다른 길로 이어간 순간.",
  "category": "SECRET",
  "nature": "계획·조절",
  "art": "056.webp",
  "art_sha256": "82dc4ddf55495b6b31f1f0063f329ac53203bfcc412d8811f7919ed8bfff7558",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "PLAN_ADAPTATION",
   "behavior_code": "CHILD_PLAN_ADAPTATION",
   "source_contract_id": "READY_CHILD_REPLAN_AFTER_CHANGE_V1"
  }
 },
 {
  "slot": 57,
  "badge_id": "BDG-DRAFT-057",
  "title": "준비 덜 됐어도 출항",
  "detail": "처음부터 완벽할 필요 없이 시작했다.",
  "category": "SECRET",
  "nature": "복귀·재도전",
  "art": "057.webp",
  "art_sha256": "39ded3e7d4cbc7ea262174eca2bdcdfe4af41bfe761006511dc6850a70bb0c36",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "SELF_START",
   "behavior_code": "START_DESPITE_CONDITION",
   "source_contract_id": "READY_START_DESPITE_CONDITION_V1"
  }
 },
 {
  "slot": 58,
  "badge_id": "BDG-DRAFT-058",
  "title": "잠깐 쉬고, 다시 출항",
  "detail": "내 상태를 돌보고 다시 선택한 도전.",
  "category": "SECRET",
  "nature": "복귀·재도전",
  "art": "058.webp",
  "art_sha256": "33f3cbe74dc821c96e874d05fdb1eba4a9fbf41c258c78cc68b36cf68a8160cd",
  "matcher": {
   "app_id": "READY_SET",
   "event_family": "RETURN_RECOVERY",
   "behavior_code": "REST_AND_RETURN",
   "source_contract_id": "READY_CONDITION_PAUSE_RETURN_V1"
  }
 },
 {
  "slot": 59,
  "badge_id": "BDG-DRAFT-059",
  "title": "우리끼리 미니 원정대",
  "detail": "함께 힘을 모으되 내 발걸음도 남았다.",
  "category": "SECRET",
  "nature": "문제해결",
  "art": "059.webp",
  "art_sha256": "0e93e9320c2dafc1f1e809c26ce2e9b0a5f457bfe35f78a0f0b868bf96efabfb",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "HELP_USE",
   "behavior_code": "MINIMAL_HINT_SOLVE",
   "source_contract_id": "SNAP_POP_HINT_TO_COMPLETION_V1"
  }
 },
 {
  "slot": 60,
  "badge_id": "BDG-DRAFT-060",
  "title": "오늘의 별자리, 나만 알아",
  "detail": "남과 비교하지 않아도 남는 특별한 하루.",
  "category": "SECRET",
  "nature": "추가도전·성장",
  "art": "060.webp",
  "art_sha256": "43176e8ca5d968bdae5bf35b70cf19e5ba59798c4fb49bc9f448627282638b54",
  "matcher": {
   "app_id": "SNAP_POP",
   "event_family": "SPECIAL_BEHAVIOR",
   "behavior_code": "SPECIAL_EXPLORATION_COMPLETED",
   "source_contract_id": "SNAP_POP_DECLARED_SPECIAL_ACTION_V1"
  }
 }
].map(b => Object.freeze(b)));
