# Yuchan Lee 연구 홈페이지

[공개 홈페이지](https://chan-ee.github.io/)는 첨부 HTML 초안의 단일 페이지 구성과 CSS를 바탕으로 합니다. Jekyll과 al-folio의 논문 선택 기능, Jekyll Scholar로 콘텐츠를 관리합니다.

## 로컬 실행

Ruby 버전은 `.ruby-version`에 지정되어 있습니다. Windows에서는 [RubyInstaller + Devkit](https://rubyinstaller.org/downloads/)을 사용합니다.

```sh
bundle install
bundle exec jekyll serve
```

[localhost:4000](http://localhost:4000/)에서 확인합니다.

## 콘텐츠 수정

- **논문**은 `_bibliography/papers.bib`에서 관리합니다. `selected = {true}`를 추가하면 홈페이지에 표시됩니다. 저자 이름은 실제 순서대로 `Last, First and Last, First` 형식으로 입력합니다. 앞 세 명이 공동 제1저자이면 `equal_contributors = {3}`을 사용합니다. `summary`에는 핵심 기여 한 문장을, `paper`, `code`, `project`에는 확인한 링크를 입력합니다.
- **News**는 `_news/`의 Markdown 파일을 추가하면 됩니다. 날짜와 시간대를 지정하면 최신 순으로 표시됩니다.
- **학력·연구 경험·수상·연락처**는 `_data/profile.yml`에서 수정합니다. 자기소개 본문은 `index.html`에 있습니다. 내용을 수정한 날짜는 `last_updated`에 갱신합니다.
- **Personal** 페이지의 목표와 취미는 `personal.html`에서 수정합니다.

## 배포와 주소 이전

`main`에 반영하면 GitHub Actions가 빌드하고 Pages에 배포합니다. 새 저장소로 옮길 때 Pages의 배포 소스를 **GitHub Actions**로 설정하세요. 워크플로가 실제 배포 주소를 조회해 canonical, Open Graph, sitemap, robots.txt를 같은 주소로 생성합니다. `_config.yml`의 `url`은 로컬 빌드의 기본 주소이며 이전 시 함께 갱신할 수 있습니다.

사용자명을 변경하면 새 계정명과 일치하는 `<사용자명>.github.io` 저장소를 사용하고 `_data/profile.yml`의 `github` 값을 수정합니다. 개인 도메인을 사용하려면 GitHub Pages의 **Custom domain** 설정과 DNS를 갱신합니다. 새 주소에서 HTTPS와 sitemap을 확인한 후 Search Console에 새 URL 접두어 속성을 추가합니다. [GitHub Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [개인 도메인 설정](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## Google Search Console

[Search Console](https://search.google.com/search-console)에 실제 배포 주소를 **URL 접두어** 속성으로 추가합니다. HTML 태그 확인 방식을 선택하고 `content` 값을 `_data/profile.yml`의 `google_site_verification`에 입력합니다. 다시 배포해 소유권을 확인한 뒤 `sitemap.xml`을 제출합니다. [소유권 확인 문서](https://support.google.com/webmasters/answer/9008080)
