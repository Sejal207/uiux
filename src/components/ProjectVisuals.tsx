import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.imageSrc) {
    return (
      <div className="project-custom-img-wrap">
        <img
          src={project.imageSrc}
          alt={`${project.title} preview`}
          loading="lazy"
          className="project-custom-img"
        />
      </div>
    );
  }

  switch (project.id) {
    case 'your-regular-company':
      return <YourRegularCompanyVisual />;
    case 'qala':
      return <QalaVisual />;
    case 'unisphere':
      return <UnisphereVisual />;
    case 'brand-visual-experiments':
      return <ExperimentsCollageVisual />;
    default:
      return null;
  }
}

function YourRegularCompanyVisual() {
  return (
    <div className="pv-scene pv-yrc">
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <div className="pv-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="pv-address">yourregularcompany.com</div>
          <div className="pv-bar-tag">LIVE SITE</div>
        </div>

        <div className="pv-browser-body">
          <div className="pv-yrc-nav">
            <span>YOUR REGULAR COMPANY</span>
            <span>PORTFOLIO / WORK / ABOUT</span>
          </div>
          <div className="pv-yrc-hero">
            <div className="pv-yrc-headline">
              <span className="pv-yrc-kicker">DESIGNER PORTFOLIO · 01</span>
              <h4>
                Visual storytelling &amp; <em>custom</em> front-end craft.
              </h4>
            </div>
            <div className="pv-yrc-editorial-block">
              <div className="pv-yrc-arch" />
              <div className="pv-yrc-lines">
                <span />
                <span />
                <span className="short" />
              </div>
            </div>
          </div>
          <div className="pv-yrc-grid">
            <div className="pv-yrc-cell">
              <span className="mono-mini">01 / DESIGNED</span>
              <div className="pv-yrc-rule" />
            </div>
            <div className="pv-yrc-cell">
              <span className="mono-mini">02 / INTERACTION</span>
              <div className="pv-yrc-rule" />
            </div>
            <div className="pv-yrc-cell">
              <span className="mono-mini">03 / DEVELOPED</span>
              <div className="pv-yrc-rule" />
            </div>
          </div>
        </div>
      </div>

      <div className="pv-yrc-overlay-card">
        <span className="mono-mini">PORTFOLIO BUILD</span>
        <div className="pv-code-snippet">
          <code>{`<Portfolio for="designer" />\n<Built endToEnd={true} />`}</code>
        </div>
      </div>

      <div className="pv-stamp">DESIGNED + BUILT</div>
    </div>
  );
}

function QalaVisual() {
  return (
    <div className="pv-scene pv-qala">
      <div className="pv-qala-backdrop-sheet">
        <span className="mono-mini">INDIA&apos;S ARTISANAL HERITAGE</span>
        <p className="pv-qala-quote">
          &ldquo;Where stories stand out, buyers connect, and artisans find their worth.&rdquo;
        </p>
      </div>

      <div className="pv-qala-phones">
        <div className="pv-phone pv-phone-left">
          <div className="pv-phone-notch" />
          <div className="pv-phone-screen">
            <div className="pv-qala-top">
              <span>QALA</span>
              <span>STORY</span>
            </div>
            <div className="pv-qala-portrait-card">
              <div className="pv-qala-sun" />
              <div className="pv-qala-hill" />
            </div>
            <div className="pv-qala-copy">
              <span className="mono-mini">ARTISAN JOURNEY</span>
              <h5>Handcrafted heritage &amp; maker presence.</h5>
            </div>
            <div className="pv-qala-pill">EXPLORE CRAFT →</div>
          </div>
        </div>

        <div className="pv-phone pv-phone-right">
          <div className="pv-phone-notch" />
          <div className="pv-phone-screen is-dark">
            <div className="pv-qala-top">
              <span>MAKER</span>
              <span>IDENTITY</span>
            </div>
            <div className="pv-qala-material-grid">
              <div className="swatch s1" />
              <div className="swatch s2" />
              <div className="swatch s3" />
            </div>
            <div className="pv-qala-copy">
              <span className="mono-mini">SELL VIA STORY</span>
              <h5>Direct buyer connection &amp; fair worth.</h5>
            </div>
            <div className="pv-qala-divider" />
            <div className="pv-qala-meta-row">
              <span>HERITAGE</span>
              <span>PROFILE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UnisphereVisual() {
  return (
    <div className="pv-scene pv-unisphere">
      <div className="pv-uni-window">
        <div className="pv-uni-header">
          <span className="pv-uni-brand">UNISPHERE // IN-HOUSE</span>
          <div className="pv-uni-tabs">
            <span className="active">STUDENT PORTAL</span>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="pv-uni-layout">
          <aside className="pv-uni-sidebar">
            <span className="mono-mini">PORTALS</span>
            <ul>
              <li className="is-on">Student Portal</li>
              <li>Admin Portal</li>
              <li>Campus Ops</li>
              <li>Mobile App</li>
            </ul>
          </aside>

          <div className="pv-uni-main">
            <div className="pv-uni-banner">
              <span className="mono-mini">4,000–5,000 LIVE USERS</span>
              <h5>All university operations unified across app &amp; web.</h5>
            </div>
            <div className="pv-uni-cards">
              <div className="pv-uni-card">
                <span className="mono-mini">PORTAL 01</span>
                <strong>Student App &amp; Web</strong>
                <div className="pv-uni-bar" />
              </div>
              <div className="pv-uni-card">
                <span className="mono-mini">PORTAL 02</span>
                <strong>Administration Desk</strong>
                <div className="pv-uni-bar short" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pv-uni-mobile-chip">
        <span className="mono-mini">APP + WEB DESIGN</span>
        <div className="pv-uni-tokens">
          <span className="t1" />
          <span className="t2" />
          <span className="t3" />
        </div>
        <small>Dual Admin &amp; Student Flows</small>
      </div>
    </div>
  );
}

function ExperimentsCollageVisual() {
  return (
    <div className="pv-scene pv-collage">
      <div className="pv-tile pv-tile-oats">
        <span className="mono-mini">POSTERS &amp; POSTS</span>
        <div className="pv-oats-label">
          <span className="pv-oats-sub">VISUAL BRANDING</span>
          <strong>
            Overnight
            <br />
            <em>Oats</em>
          </strong>
          <span className="pv-oats-net">CAMPAIGN · GRID · PRINT</span>
        </div>
      </div>

      <div className="pv-tile pv-tile-grid">
        <span className="mono-mini">SOCIAL GRID 3×3</span>
        <div className="pv-mini-social-grid">
          <span className="c-walnut" />
          <span className="c-ivory">Aa</span>
          <span className="c-olive" />
          <span className="c-caramel" />
          <span className="c-espresso">04</span>
          <span className="c-parchment" />
          <span className="c-tobacco" />
          <span className="c-walnut" />
          <span className="c-ivory">✦</span>
        </div>
      </div>

      <div className="pv-tile pv-tile-poster">
        <div className="pv-poster-top">
          <span>BRAND STUDY</span>
          <span>N° 04</span>
        </div>
        <div className="pv-poster-num">Tokeki</div>
        <div className="pv-poster-foot">
          <strong>TOKEKI BRAND</strong>
          <span>POSTERS &amp; SOCIAL POSTS</span>
        </div>
      </div>

      <div className="pv-tile pv-tile-club">
        <span className="mono-mini">CLUB &amp; BRANDS</span>
        <p>Posters, visual identity posts &amp; campaign layouts across Overnight Oats, Tokeki &amp; student clubs.</p>
      </div>
    </div>
  );
}
