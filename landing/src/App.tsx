import { Demo, DemoImage } from './Demo';
import { FeatureTabs } from './FeatureTabs';
import { InstallCommand } from './InstallCommand';

export function App() {
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="header">
        <nav className="shell nav flex items-center" aria-label="주 메뉴">
          <a className="brand flex items-center" href="#main"><img src="./assets/couchdial-icon.png" width="34" height="34" alt="" />CouchDial</a>
          <div className="nav-links flex items-center">
            <a className="nav-detail" href="#features">기능</a>
            <a className="nav-detail" href="#setup">사용법</a>
            <a className="nav-detail" href="https://github.com/Cocomong98/CouchDial">GitHub</a>
            <a className="nav-download" href="#download">다운로드</a>
          </div>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="section hero" aria-labelledby="hero-title">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">밖에서는 노트북,<br /><span>집에서는 TV.</span></h1>
              <p className="hero-description">쓰던 Mac에서 영상을 보고, 아이폰을 리모컨으로 쓰세요. 소파에 앉아 검색하고 재생할 수 있어요.</p>
              <div className="actions flex items-center">
                <a className="button primary" href="#download">Mac용 다운로드 <span aria-hidden="true">↓</span></a>
                <a className="button quiet" href="#setup">연결 방법 보기 <span aria-hidden="true">›</span></a>
              </div>
              <p className="compatibility">macOS 14 이상 · Apple Silicon 및 Intel · 무료 오픈소스</p>
            </div>
            <Demo name="watch" title="탐색과 재생" className="product"
              description="아이폰에서 오른쪽 방향키와 선택을 누르면 Mac에 YouTube 영상 목록이 열립니다. 목록에서 Blender 영상을 고른 뒤 재생하고 음량을 올립니다."
              caption="배포판 UI · YouTube 재생 예시">
              <div className="watch-mac capture-mac">
                <DemoImage src="./assets/release-ui/home-start.webp" width="1440" height="810" alt="" className="capture-initial" fetchPriority="high" />
                <DemoImage src="./assets/release-ui/home-selected.webp" width="1440" height="810" alt="" className="watch-selected" />
                <div className="watch-list">
                  <DemoImage src="./assets/release-ui/youtube-list.webp" width="1280" height="720" alt="" />
                  <i className="watch-result-focus"></i>
                </div>
                <DemoImage src="./assets/release-ui/youtube-player-42.webp" width="880" height="495" alt="" className="watch-player" />
                <video className="watch-footage" src="./assets/release-ui/big-buck-bunny.mp4" poster="./assets/release-ui/youtube-player-42.webp" width="880" height="495" muted playsInline preload="none"></video>
                <DemoImage src="./assets/release-ui/volume-before.webp" width="168" height="388" alt="" className="capture-osd watch-osd-initial" />
                <DemoImage src="./assets/release-ui/volume-after.webp" width="168" height="388" alt="" className="capture-osd watch-osd-result" />
              </div>
              <div className="watch-phone capture-phone">
                <DemoImage src="./assets/release-ui/remote-home.webp" width="390" height="844" alt="" />
                <i className="watch-press right"></i><i className="watch-press ok"></i>
                <i className="watch-press play"></i><i className="watch-press volume"></i>
              </div>
            </Demo>
          </div>
        </section>

        <section className="section light features" id="features" aria-labelledby="feature-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="feature-title">이미 가진 Mac으로<br /> 소파에서 보는 TV.</h2>
              <p>매일 쓰는 맥북도, 쉬고 있는 Mac mini도 영상 재생용으로 쓸 수 있어요. 맥북 화면에서 바로 보거나 모니터·TV에 연결하세요.</p>
            </div>
            <FeatureTabs panels={[
              <>
                <div className="feature-copy">
                  <h3>한글 검색을 아이폰에서</h3>
                  <p>리모컨의 <strong>TV에서 입력</strong>에서 한글 검색어를 보내세요.</p>
                </div>
                <Demo name="search" title="한글 검색"
                  description="아이폰에서 빅 벅 버니 블렌더를 전송하면 Mac의 YouTube 검색창에 같은 검색어와 영상 목록이 나타납니다."
                  caption="무음 데모">
                  <div className="search-remote capture-phone">
                    <DemoImage src="./assets/release-ui/search-initial.webp" width="390" height="279" alt="" className="capture-initial" />
                    <DemoImage src="./assets/release-ui/search-input.webp" width="390" height="279" alt="" className="capture-result" />
                    <i className="watch-press send"></i>
                  </div>
                  <div className="search-mac capture-mac">
                    <DemoImage src="./assets/release-ui/youtube-results.webp" width="1280" height="720" alt="" />
                  </div>
                </Demo>
              </>,
              <>
                <div className="feature-copy">
                  <h3>YouTube는 15초씩</h3>
                  <p>탐색을 지원하는 내장 플레이어에서 앞뒤로 15초씩 이동하세요.</p>
                </div>
                <Demo name="seek" title="YouTube 15초 이동"
                  description="15초 앞으로 버튼을 누르면 영상이 1분 42초에서 1분 57초의 장면으로 이동합니다."
                  caption="무음 데모">
                  <div className="feature-pair seek-pair">
                    <div className="capture-mac seek-mac">
                      <DemoImage src="./assets/release-ui/youtube-seek-before.webp" width="880" height="495" alt="" className="capture-initial" />
                      <DemoImage src="./assets/release-ui/youtube-seek-after.webp" width="880" height="495" alt="" className="capture-result" />
                    </div>
                    <div className="capture-phone seek-remote">
                      <DemoImage src="./assets/release-ui/remote-seek.webp" width="390" height="236" alt="" />
                      <i className="watch-press forward"></i>
                    </div>
                  </div>
                  <div className="seek-time"><span className="seek-before">1:42</span><span className="seek-after">1:57</span><span>재생 위치</span></div>
                </Demo>
              </>,
              <>
                <div className="feature-copy">
                  <h3>화면마다 따로 밝기 조절</h3>
                  <p>외장 모니터로 볼 때 밝기 조절을 지원하는 MacBook 화면만 어둡게 할 수 있어요.</p>
                </div>
                <Demo name="brightness" title="화면별 밝기 조절"
                  description="아이폰에서 맥북 밝기를 75%에서 25%로 낮춥니다. 외장 모니터 밝기는 75%로 유지됩니다."
                  caption="무음 데모">
                  <div className="feature-pair brightness-pair">
                    <div className="brightness-screens">
                      <div>
                        <div className="capture-mac"><DemoImage src="./assets/release-ui/home-selected.webp" width="1440" height="810" alt="" /></div>
                        <small>외장 모니터</small>
                      </div>
                      <div>
                        <div className="capture-mac brightness-internal">
                          <DemoImage src="./assets/release-ui/home-start.webp" width="1440" height="810" alt="" />
                          <DemoImage src="./assets/release-ui/brightness-before.webp" width="168" height="388" alt="" className="capture-osd brightness-osd-initial" />
                          <DemoImage src="./assets/release-ui/brightness-after.webp" width="168" height="388" alt="" className="capture-osd brightness-osd-result" />
                        </div>
                        <small>MacBook</small>
                      </div>
                    </div>
                    <div className="capture-phone brightness-remote">
                      <DemoImage src="./assets/release-ui/brightness-initial.webp" width="390" height="583" alt="" className="capture-initial" />
                      <DemoImage src="./assets/release-ui/brightness-changed.webp" width="390" height="583" alt="" className="capture-result" />
                    </div>
                  </div>
                </Demo>
              </>,
            ]} />
          </div>
        </section>

        <section className="section setup" id="setup" aria-labelledby="setup-title">
          <div className="shell">
            <div className="section-heading">
              <h2 id="setup-title">같은 Wi-Fi에서,<br />QR 한 번이면 연결.</h2>
              <p>Mac에서 영상을 고르고 재생하는 일을 아이폰 Safari에서 할 수 있어요.</p>
            </div>
            <Demo name="wifi" title="Wi-Fi와 QR 연결"
              description="같은 Wi-Fi에서 아이폰으로 Mac의 예시 QR을 스캔합니다. 아이폰에는 실제 웹 리모컨이 열리고 Mac에는 리모컨 연결됨이 표시됩니다."
              caption="무음 데모">
              <div className="wifi-mac capture-mac">
                <DemoImage src="./assets/release-ui/pairing.webp" width="1440" height="810" alt="" className="capture-initial" />
                <DemoImage src="./assets/release-ui/pairing-complete.webp" width="1440" height="810" alt="" className="capture-result" />
              </div>
              <div className="wifi-phone capture-phone">
                <div className="wifi-camera">
                  <div className="camera-preview">
                    <DemoImage src="./assets/release-ui/example-qr.webp" width="270" height="262" alt="" />
                    <i></i>
                  </div>
                  <small>카메라 데모</small>
                </div>
                <DemoImage src="./assets/release-ui/remote-home.webp" width="390" height="844" alt="" className="wifi-remote" />
              </div>
            </Demo>
            <ol className="steps">
              <li><span className="step-number" aria-hidden="true">1</span><div><h3>Mac에서 CouchDial 열기</h3><p>다운로드한 DMG에서 앱을 응용 프로그램 폴더로 옮겨 실행하세요. 로컬 네트워크 접근을 요청하면 허용하세요.</p></div></li>
              <li><span className="step-number" aria-hidden="true">2</span><div><h3>아이폰으로 QR 스캔</h3><p>Mac과 아이폰을 같은 Wi-Fi에 연결하고, Mac에 표시된 QR을 아이폰 카메라로 스캔하세요.</p></div></li>
              <li><span className="step-number" aria-hidden="true">3</span><div><h3>Safari에서 조작</h3><p>열린 페이지에서 YouTube나 OTT 타일을 고르세요. OTT 로그인에는 각 서비스의 기존 계정을 사용해요.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="section download" id="download" aria-labelledby="download-title">
          <div className="shell download-grid">
            <div>
              <img className="download-icon" src="./assets/couchdial-icon.png" width="72" height="72" loading="lazy" alt="" />
              <h2 id="download-title">내 Mac에서<br />시작하기.</h2>
              <p>macOS 14 Sonoma 이상<br />Apple Silicon 및 Intel Mac</p>
              <Demo name="dmg" title="DMG 설치" className="demo-compact"
                description="DMG 안의 CouchDial 앱을 응용 프로그램 폴더에 옮기면 설치됩니다."
                caption="무음 데모">
                <div className="install-panel demo-device">
                  <div className="install-before"><DemoImage src="./assets/couchdial-icon.png" width="34" height="34" alt="" /> <span className="install-arrow">→</span> <span>응용 프로그램</span></div>
                  <div className="install-after"><span className="install-check">✓</span>응용 프로그램에 추가</div>
                </div>
              </Demo>
              <a className="button primary" href="https://github.com/Cocomong98/CouchDial/releases/latest">최신 DMG 받기 <span aria-hidden="true">↗</span></a>
            </div>
            <div className="download-side">
              <h3>Homebrew로 설치</h3>
              <Demo name="brew" title="Homebrew 설치" className="demo-compact"
                description="터미널에서 CouchDial 설치 명령을 실행하면 설치가 완료됩니다."
                caption="무음 데모">
                <div className="install-panel demo-device">
                  <div className="install-before"><code>brew install --cask …</code></div>
                  <div className="install-after"><span className="install-check">✓</span>CouchDial 설치 완료</div>
                </div>
              </Demo>
              <InstallCommand />
              <h3>앱에서 업데이트</h3>
              <p>0.5.1부터 <strong>설정 → 앱 정보 → 업데이트 확인</strong>에서 새 버전을 설치할 수 있어요. 0.5.0 이하라면 DMG 또는 Homebrew로 한 번 업데이트해 주세요.</p>
              <Demo name="update" title="앱 업데이트" className="demo-compact"
                description="CouchDial 0.4.0의 앱 정보에서 업데이트 확인을 선택하는 화면"
                caption="무음 데모">
                <div className="capture-mac"><DemoImage src="./assets/release-ui/update.webp" width="1440" height="810" alt="" /><i className="watch-press update-check"></i></div>
              </Demo>
              <a className="text-link" href="https://github.com/Cocomong98/CouchDial/blob/main/CHANGELOG.md">변경 기록 보기 <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="section light faq" aria-labelledby="faq-title">
          <div className="shell faq-content">
            <h2 id="faq-title">자주 묻는 질문</h2>
            <div>
              <details><summary>아이폰에 앱을 따로 설치하나요?</summary><p>Mac 화면의 QR을 스캔하면 아이폰 Safari에서 웹 리모컨이 열려요.</p></details>
              <details><summary>외장 모니터 밝기도 조절할 수 있나요?</summary><p>모니터와 연결 방식에 따라 달라요. 일부 환경은 BetterDisplay가 필요해요.</p></details>
              <details><summary>어떤 서비스를 열 수 있나요?</summary><p>YouTube, 넷플릭스, 웨이브, 왓챠, 티빙, 라프텔, 쿠팡플레이 등을 홈에서 열 수 있어요. 각 서비스의 이용 조건과 기존 계정이 적용돼요.</p></details>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer light">
        <div className="shell footer-row">
          <div><a className="brand flex items-center" href="#main"><img src="./assets/couchdial-icon.png" width="28" height="28" alt="" />CouchDial</a><p><a href="https://github.com/Arunprakaash/mac-tv/tree/v0.22">Arunprakaash의 Mac TV v0.22</a>를 바탕으로 만든 MIT 오픈소스 프로젝트입니다.</p><p>데모 영상 · <a href="https://studio.blender.org/projects/big-buck-bunny/">Big Buck Bunny</a> © 2008 Blender Foundation · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · 무음 발췌 및 화면 캡처</p></div>
          <div className="footer-links flex items-center"><a href="https://github.com/Cocomong98/CouchDial">GitHub</a><a href="https://github.com/Cocomong98/CouchDial/issues">문제 제보</a></div>
        </div>
      </footer>
    </>
  );
}
