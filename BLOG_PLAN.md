# 블로그 운영 계획

> 이 파일은 계획 기록용이며 사이트에는 게시되지 않습니다 (`_config.yml`의 `exclude`).

## 계획

- **주기:** 매달 1편 포스트
- **분량:** 짧고 간결하게 (yoav.ml 수준 — 한두 화면 안에 읽히는 길이)
- **주제:** 미정 (포스트별로 정해서 아래 표에 기록)

## 포스트 기록

| 월 | 제목 | 상태 |
|---|---|---|
| 2027-01 | (미정) | 계획 |

## 포스트 작성 방법

`_posts/` 폴더에 `YYYY-MM-DD-slug.md` 이름으로 파일을 만들고 아래 머리말을 붙입니다.

```markdown
---
layout: post
title: "포스트 제목"
description: "블로그 목록에 보일 한 줄 요약"
tags: [interpretability, psycholinguistics]
---

본문 (Markdown)
```

- 저장 후 커밋·푸시하면 1~2분 안에 `https://mnjihun.github.io/blog/YYYY/slug/` 에 게시됩니다.
- 첫 포스트가 올라가면 메인 페이지에 **latest posts** 섹션이 자동으로 나타납니다 (최근 3편).
- 그림은 `images/blog/` 에 넣고 `![설명](/images/blog/파일명.png)` 로 씁니다.
