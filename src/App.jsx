import { useState } from 'react'
import { profile, projects } from './data/projects.js'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = project.image ? `./screenshots/${project.image}` : ''

  return (
    <article className={`project-card project-card--${index % 4}`}>
      <div className="project-preview">
        <div className="preview-window" aria-hidden="true">
          <div className="preview-window__bar">
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="preview-window__content">
            <span className="preview-window__eyebrow">WEEK {String(project.week).padStart(2, '0')}</span>
            <span className="preview-window__line preview-window__line--wide" />
            <span className="preview-window__line preview-window__line--short" />
            <span className="preview-window__shape" />
          </div>
        </div>
        <span className="preview-week" aria-hidden="true">{String(project.week).padStart(2, '0')}</span>
        {!imageSrc && <span className="preview-placeholder-label">스크린샷 추가 전</span>}
        {imageFailed && <span className="preview-placeholder-label" role="status">이미지를 확인해 주세요</span>}
        {imageSrc && !imageFailed && (
          <img
            className="project-preview__image"
            src={imageSrc}
            alt={`${project.title} 화면`}
            width="640"
            height="360"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__heading">
          <span className="week-label">{String(project.week).padStart(2, '0')} / WEEK</span>
          <h3>{project.title}</h3>
        </div>

        <p className="project-summary">
          {project.summary || '한 줄 소개를 src/data/projects.js에 입력해 주세요.'}
        </p>

        <div className="learning-note">
          <span className="learning-note__label">WHAT I LEARNED</span>
          <p>{project.learned || '배운 점을 src/data/projects.js에 입력해 주세요.'}</p>
        </div>

        <ul className="tool-list" aria-label={`${project.title} 사용 도구`}>
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>

        <div className="project-links">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noreferrer" aria-label={`${project.title} 배포 사이트 열기`}>
              사이트 보기 <ArrowIcon />
            </a>
          ) : (
            <span className="project-link-pending">배포 준비 중</span>
          )}
          {project.code ? (
            <a href={project.code} target="_blank" rel="noreferrer" aria-label={`${project.title} 저장소 열기`}>
              코드 보기 <ArrowIcon />
            </a>
          ) : (
            <span className="project-link-pending">코드 준비 중</span>
          )}
        </div>
      </div>
    </article>
  )
}

function App() {
  const readyProjects = projects.filter((project) => project.url && project.code).length
  const weeks = projects.map((project) => project.week)
  const weekRange = weeks.length ? `${Math.min(...weeks)}–${Math.max(...weeks)}` : ''

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="포트폴리오 맨 위로">
          <span className="brand-mark" aria-hidden="true">W</span>
          <span>MY WEB ARCHIVE</span>
        </a>
        <nav className="site-nav" aria-label="주요 메뉴">
          <a href="#about">소개</a>
          <a href="#projects">작업물</a>
        </nav>
        {profile.github ? (
          <a className="header-link" href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowIcon />
          </a>
        ) : (
          <span className="header-link header-link--muted">PORTFOLIO · 2026</span>
        )}
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> WEB CONTENTS · SEMESTER ARCHIVE</p>
            <h1 id="hero-title">배우고 만들며<br />쌓아온<br /><em>웹의 기록.</em></h1>
            <p className="hero-description">
              계산기부터 보안 도구까지, 한 학기 동안 만든 프로젝트를 한곳에 모았습니다.
              작은 시도들이 모여 지금의 나를 만듭니다.
            </p>
            <a className="hero-cta" href="#projects">
              작업물 둘러보기 <span aria-hidden="true">↓</span>
            </a>
          </div>

          <aside className="profile-card" id="about" aria-labelledby="profile-title">
            <div className="profile-card__topline">
              <span>ABOUT THE CREATOR</span>
              <span className="profile-status"><i /> OPEN TO LEARN</span>
            </div>
            <div className="profile-avatar" aria-hidden="true">
              <span>{profile.name ? profile.name.slice(0, 1) : 'W'}</span>
              <i />
            </div>
            <h2 id="profile-title">{profile.name || '이름을 입력하세요'}</h2>
            <p className="profile-intro">
              {profile.intro || '나를 소개하는 한 줄을 src/data/projects.js에 적어 주세요.'}
            </p>
            <div className="profile-card__footer">
              <span>POLYTECH · CYBERSECURITY</span>
              {profile.github ? (
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub 프로필 열기">
                  <ArrowIcon />
                </a>
              ) : (
                <span className="profile-edit-hint">프로필 편집 → projects.js</span>
              )}
            </div>
            <span className="profile-orbit profile-orbit--one" aria-hidden="true" />
            <span className="profile-orbit profile-orbit--two" aria-hidden="true" />
          </aside>
          <span className="hero-index" aria-hidden="true">
            01 — {String(projects.length).padStart(2, '0')}
          </span>
        </section>

        <section className="work-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> THE COLLECTION</p>
              <h2 id="projects-title">작업물 <span>모아보기</span></h2>
            </div>
            <p className="section-aside">
              {weekRange && <span>{weekRange}주차</span>}
              <span>{projects.length} PROJECTS</span>
            </p>
          </div>

          <div className="collection-note">
            <span className="collection-note__mark" aria-hidden="true">✳</span>
            <p>각 프로젝트의 배포 주소와 저장소 링크는 <code>src/data/projects.js</code>에서 채울 수 있어요.</p>
            <span className="collection-note__status">{readyProjects} / {projects.length} LINKS READY</span>
          </div>

          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.repo} project={project} index={index} />
              ))}
            </div>
          ) : (
            <p className="empty-state">아직 등록된 작업물이 없습니다.</p>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#top" aria-label="페이지 맨 위로">
          <span className="brand-mark" aria-hidden="true">W</span>
          <span>MADE WITH CURIOSITY</span>
        </a>
        <p>한 학기의 배움과 성장, 그리고 다음 페이지.</p>
        <a className="back-to-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </>
  )
}

export default App
