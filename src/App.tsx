import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  categories,
  sampleItems,
  type Category,
  type Item,
} from "./data/items";

type Screen = "home" | "browse" | "wishlist";

const categoryIcons: Record<Category, string> = {
  공구: "tool",
  캠핑: "camp",
  생활가전: "home",
  "취미·스포츠": "sport",
  육아용품: "baby",
};

function Icon({
  name,
  size = 20,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    tool: <><path d="m14.7 6.3 3 3" /><path d="M5 21a2 2 0 0 1-1.4-3.4l9.9-9.9a6 6 0 0 0 7.3-7.3l-3.4 3.4-3.2-.6-.6-3.2L17 0a6 6 0 0 0-7.3 7.3l-9.9 9.9A2 2 0 0 0 1.2 21H5Z" transform="translate(2 2) scale(.85)" /></>,
    camp: <><path d="m3 20 9-16 9 16H3Z" /><path d="m9 20 3-6 3 6M12 4v3" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    sport: <><circle cx="12" cy="12" r="9" /><path d="M8 4.5c2 2 3 4.4 3 7.5s-1 5.5-3 7.5M16 4.5c-2 2-3 4.4-3 7.5s1 5.5 3 7.5M3 12h18" /></>,
    baby: <><circle cx="12" cy="12" r="9" /><path d="M8 14s1.3 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></>,
    drill: <><path d="M3 9h11l3 3-3 3H3z" /><path d="M14 9V6h3v3M6 15v4h5v-4M17 12h4" /><path d="m8 9 2-3" /></>,
    tent: <><path d="m2 20 10-17 10 17H2Z" /><path d="M9 20v-5l3-4 3 4v5M12 3v4" /></>,
    cleaner: <><path d="M8 3h8v4H8zM10 7v8l-3 5h10l-3-5V7M8 12h8" /><path d="M12 3V1" /></>,
    table: <><path d="M4 8h16l-2 4H6L4 8ZM7 12l-2 8M17 12l2 8M12 12v8" /></>,
    bike: <><circle cx="6" cy="16" r="4" /><circle cx="18" cy="16" r="4" /><path d="m6 16 4-8h4l4 8M9 12h7M12 8l-2-3H7" /></>,
    projector: <><rect x="3" y="6" width="18" height="12" rx="3" /><circle cx="15" cy="12" r="3" /><path d="M6 10h3M6 13h2" /></>,
    yoga: <><path d="M4 17c0-3 2-5 5-5h7a4 4 0 0 1 0 8H8a4 4 0 0 1-4-3Z" /><circle cx="9" cy="6" r="3" /><path d="m9 9 2 4" /></>,
    glue: <><path d="m8 3 8 3-2 5-8-3zM6 9l8 3-3 8-7-3zM14 12l5 2" /><path d="m10 5 1-2" /></>,
    chair: <><path d="M6 4v8h12V4M6 12v8M18 12v8M6 16h12" /><path d="M8 7h8" /></>,
    racket: <><ellipse cx="12" cy="8" rx="5" ry="7" transform="rotate(35 12 8)" /><path d="m15 13 5 7M8 4l7 6M6 7l7 6" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>,
    leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.sparkle}
    </svg>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [items, setItems] = useState<Item[]>(sampleItems);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "전체">(
    "전체",
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [formValues, setFormValues] = useState({
    name: "",
    category: "",
    description: "",
    dailyPrice: "",
  });

  useEffect(() => {
    if (!isModalOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  function closeModal() {
    setIsModalOpen(false);
    setFormError("");
    setFormValues({ name: "", category: "", description: "", dailyPrice: "" });
  }

  const filteredItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "전체" || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        `${item.name} ${item.category} ${item.description} ${item.neighborhood}`
          .toLocaleLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [items, search, selectedCategory]);

  function showBrowse(category: Category | "전체" = "전체") {
    setSelectedCategory(category);
    setScreen("browse");
  }

  function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const price = Number(formValues.dailyPrice);
    if (
      !formValues.name.trim() ||
      !formValues.category ||
      formValues.dailyPrice.trim() === ""
    ) {
      setFormError("물품명, 카테고리, 일일 대여료를 입력해 주세요.");
      return;
    }
    if (!Number.isFinite(price) || price < 0) {
      setFormError("일일 대여료는 0원 이상으로 입력해 주세요.");
      return;
    }

    const category = formValues.category as Category;
    const iconByCategory: Record<Category, string> = {
      공구: "tool",
      캠핑: "tent",
      생활가전: "home",
      "취미·스포츠": "sport",
      육아용품: "baby",
    };
    const newItem: Item = {
      id: Date.now(),
      name: formValues.name.trim(),
      category,
      description: formValues.description.trim() || "이웃과 함께 나누는 물건이에요.",
      dailyPrice: price,
      status: "대여 가능",
      neighborhood: "우리 동네",
      owner: "나",
      icon: iconByCategory[category],
      color: "mint",
    };
    setItems((currentItems) => [newItem, ...currentItems]);
    setSearch("");
    setSelectedCategory("전체");
    setScreen("browse");
    closeModal();
  }

  const navItems: { id: Screen; label: string; icon: string }[] = [
    { id: "home", label: "홈", icon: "home" },
    { id: "browse", label: "물품 둘러보기", icon: "search" },
    { id: "wishlist", label: "대여 희망 목록", icon: "heart" },
  ];

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <button
            className="brand"
            type="button"
            onClick={() => setScreen("home")}
            aria-label="우리동네 물건 공유 홈"
          >
            <span className="brand-mark"><Icon name="leaf" size={21} /></span>
            <span>우리동네 <b>물건 공유</b></span>
          </button>
          <nav className="main-nav" aria-label="주요 메뉴">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`nav-link ${screen === item.id ? "active" : ""}`}
                onClick={() => setScreen(item.id)}
                aria-current={screen === item.id ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            className="header-cta"
            type="button"
            onClick={() => {
              showBrowse();
              setIsModalOpen(true);
            }}
          >
            <Icon name="plus" size={17} /> 물건 나누기
          </button>
        </div>
      </header>

      <main>
        {screen === "home" && (
          <>
            <section className="hero page-width">
              <div className="hero-copy">
                <span className="eyebrow"><Icon name="sparkle" size={15} /> 우리 동네에서 시작하는 작은 나눔</span>
                <h1>필요한 만큼 빌리고,<br /><span>이웃과 함께 나눠요.</span></h1>
                <p>잠깐 필요한 물건, 이웃에게 빌려보세요.<br />안 쓰는 물건은 새로운 주인을 만날 수 있어요.</p>
                <form
                  className="hero-search"
                  onSubmit={(event) => {
                    event.preventDefault();
                    showBrowse();
                  }}
                  role="search"
                >
                  <Icon name="search" size={20} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="어떤 물건을 찾으세요?"
                    aria-label="물품 검색"
                  />
                  <button type="submit">물품 찾기</button>
                </form>
                <div className="hero-note">
                  <span className="avatar-stack"><i>민</i><i>지</i><i>은</i></span>
                  <span><b>우리 동네 이웃</b>과 함께 나누는 중</span>
                </div>
              </div>
              <div className="hero-art" aria-label="이웃과 물건을 나누는 모습">
                <div className="art-sun" />
                <div className="art-caption"><span className="caption-dot" /> 가까운 이웃과 가볍게</div>
                <div className="art-object object-box"><Icon name="tool" size={43} /></div>
                <div className="art-object object-plant"><Icon name="leaf" size={49} /></div>
                <div className="art-object object-tent"><Icon name="tent" size={52} /></div>
                <div className="art-ground" />
                <div className="art-small-card"><span className="mini-icon"><Icon name="heart" size={17} /></span><span><b>함께라서 더 좋아요</b><small>나눔이 만드는 동네의 온기</small></span></div>
              </div>
            </section>

            <section className="category-section page-width">
              <div className="section-heading">
                <div><p className="section-kicker">FIND YOUR NEXT FAVORITE</p><h2>어떤 물건이 필요하세요?</h2></div>
                <button className="text-link" type="button" onClick={() => showBrowse()}>전체 보기 <Icon name="arrow" size={17} /></button>
              </div>
              <div className="category-grid">
                {categories.map((category, index) => (
                  <button
                    className={`category-card category-${index}`}
                    key={category}
                    type="button"
                    onClick={() => showBrowse(category)}
                  >
                    <span className="category-icon"><Icon name={categoryIcons[category]} size={23} /></span>
                    <span className="category-name">{category}</span>
                    <span className="category-arrow"><Icon name="chevron" size={16} /></span>
                  </button>
                ))}
              </div>
            </section>

            <section className="featured-section page-width">
              <div className="section-heading">
                <div><p className="section-kicker">LOVED BY YOUR NEIGHBORS</p><h2>이웃들의 추천 물품</h2><p className="section-subtitle">가까운 곳에서 지금 빌릴 수 있어요.</p></div>
                <button className="text-link" type="button" onClick={() => showBrowse()}>물품 더 보기 <Icon name="arrow" size={17} /></button>
              </div>
              <ItemGrid items={items.slice(0, 4)} />
            </section>
          </>
        )}

        {screen === "browse" && (
          <section className="browse-page page-width">
            <div className="browse-heading">
              <div>
                <p className="section-kicker">NEARBY FINDS</p>
                <h1>물품 둘러보기</h1>
                <p className="section-subtitle">필요한 물건을 찾고, 이웃과 나눠보세요.</p>
              </div>
              <button className="primary-button register-button" type="button" onClick={() => setIsModalOpen(true)}>
                <Icon name="plus" size={18} /> 물품 등록
              </button>
            </div>
            <div className="browse-toolbar">
              <label className="browse-search">
                <Icon name="search" size={19} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="물품명이나 동네를 검색해 보세요" aria-label="물품명이나 동네 검색" />
                {search && <button type="button" className="clear-search" onClick={() => setSearch("")} aria-label="검색어 지우기"><Icon name="close" size={16} /></button>}
              </label>
              <div className="category-filters" aria-label="카테고리 필터">
                {(["전체", ...categories] as const).map((category) => (
                  <button key={category} type="button" className={`filter-chip ${selectedCategory === category ? "selected" : ""}`} onClick={() => setSelectedCategory(category)}>{category}</button>
                ))}
              </div>
            </div>
            <div className="results-meta"><b>{filteredItems.length}개</b>의 물품을 찾았어요</div>
            {filteredItems.length ? <ItemGrid items={filteredItems} /> : (
              <div className="empty-state"><span className="empty-icon"><Icon name="search" size={28} /></span><h2>찾으시는 물건이 없어요</h2><p>검색어나 카테고리를 바꿔 다시 찾아보세요.</p><button className="secondary-button" type="button" onClick={() => { setSearch(""); setSelectedCategory("전체"); }}>필터 초기화</button></div>
            )}
          </section>
        )}

        {screen === "wishlist" && (
          <section className="wishlist-page page-width">
            <div className="browse-heading">
              <div><p className="section-kicker">YOUR WISHLIST</p><h1>대여 희망 목록</h1><p className="section-subtitle">빌리고 싶은 물건을 한곳에 모아볼 수 있어요.</p></div>
            </div>
            <div className="empty-state wishlist-empty">
              <span className="empty-icon"><Icon name="heart" size={28} /></span>
              <h2>아직 담긴 물건이 없어요</h2>
              <p>대여 희망 목록 기능은 준비 중이에요.<br />먼저 우리 동네 물품을 둘러보세요.</p>
              <button className="primary-button" type="button" onClick={() => showBrowse()}>물품 둘러보기 <Icon name="arrow" size={17} /></button>
              <span className="coming-soon">목록 저장 기능은 다음 버전에서 만나요</span>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width"><div className="footer-brand"><span className="brand-mark"><Icon name="leaf" size={19} /></span> 우리동네 물건 공유</div><p>필요한 만큼 빌리고, 이웃과 함께 나누는 동네.</p><span>© 2026 우리동네 물건 공유 · 교육용 MVP</span></div>
      </footer>

      {isModalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <section className="register-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-heading"><div><p className="section-kicker">SHARE WITH NEIGHBORS</p><h2 id="modal-title">물품 등록하기</h2><p>사용하지 않는 물건을 이웃과 나눠보세요.</p></div><button className="icon-button" type="button" onClick={closeModal} aria-label="모달 닫기"><Icon name="close" size={21} /></button></div>
            <form onSubmit={handleRegister} noValidate>
              <label className="form-field"><span>물품명 <em>*</em></span><input autoFocus value={formValues.name} onChange={(event) => setFormValues({ ...formValues, name: event.target.value })} placeholder="예: 충전식 전동드릴" /></label>
              <label className="form-field"><span>카테고리 <em>*</em></span><select value={formValues.category} onChange={(event) => setFormValues({ ...formValues, category: event.target.value })}><option value="">카테고리를 선택해 주세요</option>{categories.map((category) => <option value={category} key={category}>{category}</option>)}</select></label>
              <label className="form-field"><span>물품 설명 <small>선택</small></span><textarea rows={3} value={formValues.description} onChange={(event) => setFormValues({ ...formValues, description: event.target.value })} placeholder="물품 상태나 대여 시 참고할 점을 알려주세요." /></label>
              <label className="form-field"><span>일일 대여료 <em>*</em></span><div className="price-input"><input type="number" min="0" step="1" value={formValues.dailyPrice} onChange={(event) => setFormValues({ ...formValues, dailyPrice: event.target.value })} placeholder="0" /><span>원 / 일</span></div></label>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={closeModal}>취소</button><button type="submit" className="primary-button">물품 등록하기 <Icon name="arrow" size={17} /></button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function ItemGrid({ items }: { items: Item[] }) {
  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item.id}>
          <div className={`item-visual visual-${item.color}`}>
            <span className="item-category-tag">{item.category}</span>
            <span className="item-art"><Icon name={item.icon} size={49} /></span>
            <span className={`availability ${item.status === "대여 가능" ? "available" : "rented"}`}><i />{item.status}</span>
          </div>
          <div className="item-info">
            <div className="item-title-row"><h3>{item.name}</h3><button className="save-button" type="button" aria-label="대여 희망 목록 저장 기능은 준비 중" title="대여 희망 목록 기능은 준비 중이에요"><Icon name="heart" size={18} /></button></div>
            <p className="item-description">{item.description}</p>
            <div className="item-location"><Icon name="pin" size={14} />{item.neighborhood} <span>·</span> {item.owner}님</div>
            <div className="item-card-bottom"><span><strong>{item.dailyPrice.toLocaleString("ko-KR")}원</strong> <small>/ 일</small></span><span className="card-arrow"><Icon name="arrow" size={17} /></span></div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default App;
