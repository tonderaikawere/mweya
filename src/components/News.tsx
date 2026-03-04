import React, { useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md';

const Wrapper = styled.section`
  height: 100vh;
  background: ${(props) => props.theme.color.white};
  padding: 0;
  display: grid;
  place-items: stretch;
`;

const SidebarFooter = styled.div`
  padding: 12px 16px;
  background: #ffffff;
  border-top: 1px solid rgba(46, 25, 16, 0.08);
  display: grid;
  gap: 10px;
`;

const ArrowRow = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;

const ArrowHelp = styled.div`
  display: grid;
  gap: 6px;
  text-align: center;
  font-family: ${(props) => props.theme.fam.medium};
  font-size: 11px;
  color: rgba(0, 0, 0, 0.58);
  line-height: 16px;
`;

const ArrowBtn = styled.button`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid rgba(46, 25, 16, 0.16);
  background: rgba(46, 25, 16, 0.03);
  cursor: pointer;
  display: grid;
  place-items: center;
  color: #2e1910;

  &:hover {
    border-color: rgba(46, 25, 16, 0.26);
    background: rgba(46, 25, 16, 0.05);
  }

  &:focus-visible {
    outline: 2px solid rgba(0, 156, 207, 0.28);
    outline-offset: 2px;
  }

  svg {
    font-size: 22px;
  }
`;

const Shell = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 360px 1fr;
  min-height: 0;

  @media (min-width: 1200px) {
    grid-template-columns: 380px 1fr;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-rows: 320px 1fr;
  }
`;

const Sidebar = styled.aside`
  background: #ffffff;
  border-right: 1px solid rgba(46, 25, 16, 0.12);
  min-height: 0;
  display: grid;
  grid-template-rows: auto auto 1fr;
`;

const SidebarHeader = styled.div`
  padding: 16px 16px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #243432;

  h2 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #ffffff;
    font-size: 16px;
    letter-spacing: 0.8px;
  }

  span {
    font-family: ${(props) => props.theme.fam.medium};
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const SearchRow = styled.div`
  padding: 12px 16px 12px;
  background: #ffffff;
  border-bottom: 1px solid rgba(46, 25, 16, 0.08);

  input {
    width: 100%;
    border: 1px solid rgba(46, 25, 16, 0.16);
    border-radius: 10px;
    padding: 10px 12px;
    outline: none;
    font-family: ${(props) => props.theme.fam.regular};
    font-size: 13px;
    background: rgba(46, 25, 16, 0.04);

    &:focus {
      border-color: ${(props) => props.theme.color.blue};
      box-shadow: 0 0 0 3px rgba(0, 156, 207, 0.18);
    }
  }
`;

const List = styled.div`
  overflow: auto;
  min-height: 0;

  &::-webkit-scrollbar {
    width: 10px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(46, 25, 16, 0.18);
    border-radius: 999px;
    border: 3px solid #ffffff;
  }
`;

const ListItem = styled.button<{ $active: boolean }>`
  width: 100%;
  border: none;
  background: ${(p) => (p.$active ? 'rgba(0, 156, 207, 0.1)' : 'transparent')};
  padding: 12px 16px;
  cursor: pointer;
  text-align: left;
  display: grid;
  gap: 4px;
  border-bottom: 1px solid rgba(46, 25, 16, 0.08);

  &:hover {
    background: ${(p) => (p.$active ? 'rgba(0, 156, 207, 0.14)' : 'rgba(46, 25, 16, 0.04)')};
  }

  &:focus-visible {
    outline: 2px solid rgba(46, 25, 16, 0.28);
    outline-offset: -2px;
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
  }

  .title {
    font-family: ${(props) => props.theme.fam.bold};
    color: #2e1910;
    font-size: 13px;
    line-height: 18px;
    max-height: 36px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .date {
    font-family: ${(props) => props.theme.fam.medium};
    color: rgba(0, 0, 0, 0.55);
    font-size: 11px;
    white-space: nowrap;
  }
`;

const ReaderPane = styled.main`
  min-height: 0;
  display: grid;
  grid-template-rows: auto 1fr;
`;

const ReaderHeader = styled.div`
  padding: 16px 18px;
  background: #ffffff;
  border-bottom: 1px solid rgba(46, 25, 16, 0.12);
  display: flex;
  flex-direction: column;
  gap: 4px;

  h3 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 20px;
    line-height: 26px;
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: ${(props) => props.theme.fam.medium};
    color: rgba(0, 0, 0, 0.55);
    font-size: 12px;
  }
`;

const ReaderScroll = styled.article`
  overflow: auto;
  min-height: 0;
  padding: 18px;
  display: grid;
  gap: 14px;

  background: ${(props) => props.theme.color.white};

  &::-webkit-scrollbar {
    width: 10px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(46, 25, 16, 0.18);
    border-radius: 999px;
    border: 3px solid ${(props) => props.theme.color.white};
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 300px;
  border-radius: 12px;
  object-fit: cover;
  display: block;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);

  @media (min-width: 1200px) {
    height: 360px;
  }
`;

const InlineImage = styled.img`
  width: 100%;
  height: 260px;
  border-radius: 12px;
  object-fit: cover;
  display: block;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
`;

const Article = styled.div`
  background: #ffffff;
  border: 1px solid rgba(46, 25, 16, 0.12);
  border-radius: 12px;
  padding: 18px;
  display: grid;
  gap: 12px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.06);

  p {
    margin: 0;
    font-family: ${(props) => props.theme.fam.regular};
    color: rgba(0, 0, 0, 0.72);
    font-size: 14px;
    line-height: 24px;
  }
`;

type Post = {
  id: string;
  createdAt: string;
  title: string;
  tag: string;
  coverImage: string;
  images: string[];
  paragraphs: string[];
};

const buildLongArticle = (opts: {
  title: string;
  tag: string;
  context: string;
  program: string;
  fieldNote: string;
}) => {
  const p1 = `Climate action becomes real when it is measurable, deliverable, and understood by the people who carry it out. ${opts.context} In our work at Mweya, we approach this by building a clear baseline first, then translating that baseline into specific operational decisions that can be tracked over time. This is how organisations avoid confusion, reduce reporting fatigue, and move toward credible mitigation outcomes.`;
  const p2 = `The starting point is almost always the same: define boundaries, identify what data already exists, and agree on a reporting cadence that matches capacity. ${opts.program} We focus on simple systems that can be sustained internally—because a dashboard that cannot be maintained is not a solution, it is a liability. A well-scoped baseline makes reduction planning practical and helps teams prioritise actions with the best cost-to-impact ratio.`;
  const p3 = `Implementation quality is where most climate plans succeed or fail. We design delivery routines that are easy to repeat: weekly check-ins, monthly progress reviews, and quarterly learning notes. These habits keep partners aligned, surface risks early, and help maintain trust. In parallel, we improve documentation so claims remain evidence-based, even as teams change and projects grow.`;
  const p4 = `On the ground, context matters. ${opts.fieldNote} We work closely with communities, institutions, and project partners to validate assumptions and ensure project benefits are clear. This includes clarifying roles, managing expectations, and building monitoring methods that reflect reality rather than ideal scenarios. When measurement is practical, teams keep doing it—and that is what makes impact visible.`;
  const p5 = `Offsets are sometimes part of the pathway, but only when integrity is treated as non‑negotiable. We emphasise transparent quality criteria, traceable documentation, and communication that avoids overclaiming. A credible approach explains what was measured, what changed, and what is still uncertain. That honesty protects reputations and improves long-term outcomes.`;
  const p6 = `If you are exploring a similar pathway, the key is to start small and build consistency: choose a manageable scope, identify the decision-makers who will use the data, and commit to a cadence your team can sustain. Over time, this creates a living system—one that supports both climate mitigation and the broader development outcomes that communities need.`;
  return [p1, p2, p3, p4, p5, p6];
};

export default function News() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const readerRef = useRef<HTMLElement | null>(null);
  const prevBodyOverflowRef = useRef<string | null>(null);
  const lastScrollYRef = useRef<number>(0);

  const [pinned, setPinned] = useState(false);
  const [released, setReleased] = useState(false);

  const posts = useMemo(
    () => {
      const seeds: Array<{
        id: string;
        createdAt: string;
        title: string;
        tag: string;
        coverImage: string;
        images: string[];
        context: string;
        program: string;
        fieldNote: string;
      }> = [
        {
          id: 'footprinting',
          createdAt: '2026-03-04',
          title: 'From footprinting to mitigation: a practical path to action',
          tag: 'Measurement',
          coverImage: '/images/s1.png',
          images: ['/images/s2.png', '/images/s3.png'],
          context: 'When teams say they want a “net-zero plan,” they often mean they want clarity: what to measure, what to change, and how to report progress without overpromising.',
          program: 'In footprinting projects, we typically begin by mapping the operational boundary, setting a baseline year, and identifying the few indicators that will be maintained over time.',
          fieldNote: 'In partner workshops, we often see the same challenge: data exists, but ownership is unclear and reporting is not tied to decisions.',
        },
        {
          id: 'project-delivery',
          createdAt: '2026-02-12',
          title: 'What it takes to deliver climate projects that last',
          tag: 'Projects',
          coverImage: '/images/s2.png',
          images: ['/images/s1.png', '/images/s3.png'],
          context: 'Durable climate projects are less about perfect plans and more about consistent delivery routines, local buy-in, and measurable outcomes.',
          program: 'For delivery support, we define roles early, establish lightweight governance, and build monitoring that can be performed with the time and tools available.',
          fieldNote: 'Field visits frequently highlight small operational bottlenecks—maintenance, replacement parts, and training—that determine whether outcomes persist.',
        },
        {
          id: 'partner-spotlight',
          createdAt: '2026-01-18',
          title: 'Partner spotlight: building pathways with institutions and communities',
          tag: 'Partners',
          coverImage: '/images/s3.png',
          images: ['/images/s1.png', '/images/s2.png'],
          context: 'Collaboration is not a slogan; it is a structure. Strong partnerships clarify outcomes, responsibilities, and the evidence required to claim impact.',
          program: 'We structure partner work around shared outcomes and a reporting rhythm that keeps everyone aligned—without adding unnecessary complexity.',
          fieldNote: 'A recurring lesson is that transparency reduces friction: when partners can see progress and risks early, they respond faster and with more trust.',
        },
        {
          id: 'offset-integrity',
          createdAt: '2025-11-05',
          title: 'Offset integrity: what to ask before you buy or partner',
          tag: 'Integrity',
          coverImage: '/images/s1.png',
          images: ['/images/s2.png', '/images/s3.png'],
          context: 'Offsets can help fund development and mitigation, but only when quality is treated as non-negotiable and documentation is traceable.',
          program: 'We evaluate integrity by checking additionality, permanence, leakage risk, and monitoring quality, then documenting criteria in plain language.',
          fieldNote: 'In practice, the best signals are operational: who collects the data, how often, and what happens when monitoring finds issues.',
        },
        {
          id: 'impact-reporting',
          createdAt: '2025-10-14',
          title: 'Impact reporting that teams can maintain (without burnout)',
          tag: 'Impact',
          coverImage: '/images/s2.png',
          images: ['/images/s3.png', '/images/s1.png'],
          context: 'Impact reporting fails when it becomes a quarterly scramble. It succeeds when it is built into routine operations and owned by a real team.',
          program: 'We recommend a small, stable set of indicators paired with consistent collection routines and periodic verification.',
          fieldNote: 'The most useful reports are readable: they explain methods, limitations, and what changed—not just the numbers.',
        },
      ];

      const generated: Post[] = [];
      const imgPool = ['/images/s1.png', '/images/s2.png', '/images/s3.png'];

      for (let i = 0; i < 20; i += 1) {
        const base = seeds[i % seeds.length];
        const index = i + 1;
        const id = `${base.id}-${index}`;
        const createdAt = base.createdAt;
        const title = index <= seeds.length ? base.title : `${base.title} (Field Notes ${index})`;
        const tag = base.tag;
        const coverImage = imgPool[i % imgPool.length];
        const images = [imgPool[(i + 1) % imgPool.length], imgPool[(i + 2) % imgPool.length]];
        const paragraphs = buildLongArticle({
          title,
          tag,
          context: base.context,
          program: base.program,
          fieldNote: base.fieldNote,
        });

        generated.push({
          id,
          createdAt,
          title,
          tag,
          coverImage,
          images,
          paragraphs,
        });
      }

      return generated;
    },
    []
  );

  const [activeId, setActiveId] = useState(posts[0]?.id);
  const active = posts.find((p) => p.id === activeId) ?? posts[0];

  const [query, setQuery] = useState('');
  const filtered = query.trim()
    ? posts.filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()))
    : posts;

  const tryScroll = (el: HTMLElement, deltaY: number) => {
    const maxScrollTop = el.scrollHeight - el.clientHeight;
    const next = Math.max(0, Math.min(maxScrollTop, el.scrollTop + deltaY));
    const didScroll = next !== el.scrollTop;
    if (didScroll) el.scrollTop = next;
    return didScroll;
  };

  const onWheelSelf = (e: React.WheelEvent<HTMLElement>) => {
    const didScroll = tryScroll(e.currentTarget, e.deltaY);
    if (pinned) {
      e.preventDefault();
      return;
    }
    if (didScroll) e.preventDefault();
  };

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const targetTop = window.scrollY + el.getBoundingClientRect().top;
      const targetBottom = targetTop + el.getBoundingClientRect().height;
      const currentY = window.scrollY;
      const lastY = lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      const viewportBottom = currentY + window.innerHeight;

      const isOverlapping = viewportBottom > targetTop && currentY < targetBottom;
      const skippedDown = lastY < targetTop && currentY >= targetBottom;
      const skippedUp = lastY > targetBottom && viewportBottom <= targetTop;

      if (released) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          setReleased(false);
        }
        return;
      }

      if (!pinned) {
        if (isOverlapping || skippedDown || skippedUp) {
          window.scrollTo({ top: targetTop, behavior: 'auto' });
          setPinned(true);
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pinned, released]);

  useEffect(() => {
    if (!pinned) return;
    const el = wrapperRef.current;
    if (!el) return;

    const preventWheel = (e: WheelEvent) => {
      e.preventDefault();
    };

    const preventTouchMove = (e: TouchEvent) => {
      e.preventDefault();
    };

    const preventScrollKeys = (e: KeyboardEvent) => {
      const keys = [
        'ArrowUp',
        'ArrowDown',
        'PageUp',
        'PageDown',
        'Home',
        'End',
        ' ',
      ];
      if (keys.includes(e.key)) e.preventDefault();
    };

    if (prevBodyOverflowRef.current === null) {
      prevBodyOverflowRef.current = document.body.style.overflow;
    }
    document.body.style.overflow = 'hidden';

    window.addEventListener('wheel', preventWheel, { passive: false });
    window.addEventListener('touchmove', preventTouchMove, { passive: false });
    window.addEventListener('keydown', preventScrollKeys, { passive: false });

    return () => {
      window.removeEventListener('wheel', preventWheel);
      window.removeEventListener('touchmove', preventTouchMove);
      window.removeEventListener('keydown', preventScrollKeys);
      document.body.style.overflow = prevBodyOverflowRef.current ?? '';
      prevBodyOverflowRef.current = null;
    };
  }, [pinned]);

  const scrollToTopAndRelease = () => {
    if (listRef.current) listRef.current.scrollTop = 0;
    if (readerRef.current) readerRef.current.scrollTop = 0;
    setPinned(false);
    setReleased(true);

    const hero = document.getElementById('home');
    if (hero) {
      requestAnimationFrame(() => {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const scrollToBottomAndRelease = () => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
    if (readerRef.current) readerRef.current.scrollTop = readerRef.current.scrollHeight;
    setPinned(false);
    setReleased(true);
    const el = wrapperRef.current;
    if (el) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().bottom + 1, behavior: 'smooth' });
    }
  };

  return (
    <Wrapper id="news" ref={wrapperRef}>
      <Shell>
        <Sidebar>
          <SidebarHeader>
            <h2>News</h2>
            <span>{filtered.length}</span>
          </SidebarHeader>

          <SearchRow>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search news"
              aria-label="Search news"
            />
          </SearchRow>

          <List ref={listRef} as="div" onWheel={onWheelSelf} aria-label="News list">
            {filtered.map((post) => (
              <ListItem
                key={post.id}
                type="button"
                $active={post.id === active.id}
                onClick={() => setActiveId(post.id)}
              >
                <div className="row">
                  <div className="title">{post.title}</div>
                  <div className="date">{post.createdAt}</div>
                </div>
              </ListItem>
            ))}
          </List>

          <SidebarFooter>
            <ArrowRow>
              <ArrowBtn type="button" aria-label="Go to hero" onClick={scrollToTopAndRelease}>
                <MdKeyboardArrowUp />
              </ArrowBtn>
              <ArrowBtn type="button" aria-label="Go to next section" onClick={scrollToBottomAndRelease}>
                <MdKeyboardArrowDown />
              </ArrowBtn>
            </ArrowRow>
            <ArrowHelp>
              <div>Up: Back to Hero</div>
              <div>Down: Continue past News</div>
            </ArrowHelp>
          </SidebarFooter>
        </Sidebar>

        <ReaderPane>
          <ReaderHeader>
            <h3>{active.title}</h3>
            <div className="meta">
              <span>{active.tag}</span>
              <span>{active.createdAt}</span>
            </div>
          </ReaderHeader>

          <ReaderScroll ref={readerRef} onWheel={onWheelSelf} aria-label="Article reader">
            <HeroImage src={active.coverImage} alt={active.title} />
            <Article>
              {active.paragraphs.map((para, idx) => (
                <React.Fragment key={`${active.id}-${idx}`}>
                  <p>{para}</p>
                  {idx === 1 ? <InlineImage src={active.images[0]} alt="Article" /> : null}
                  {idx === 3 ? <InlineImage src={active.images[1]} alt="Article" /> : null}
                </React.Fragment>
              ))}
            </Article>
          </ReaderScroll>
        </ReaderPane>
      </Shell>
    </Wrapper>
  );
}
