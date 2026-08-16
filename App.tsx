const botLink = "https://t.me/noctis_vpn_bot";
const logoUrl = "https://i.ibb.co/SXsSwHnQ/image.png";

const plans = [
  {
    name: "Start",
    data: "30 GB",
    devices: "1 устройство",
    price: "49",
    note: "Легкий вход в NoctisVPN для одного устройства.",
  },
  {
    name: "Plus",
    data: "150 GB",
    devices: "3 устройства",
    price: "99",
    note: "Оптимальный тариф для телефона, ноутбука и планшета.",
    featured: true,
  },
  {
    name: "Pro",
    data: "500 GB",
    devices: "10 устройств",
    price: "199",
    note: "Максимум трафика для всех личных устройств.",
  },
];

const tech = [
  ["HY2 / Hysteria 2", "Современный протокол поверх QUIC, который хорошо держит скорость и стабильность даже в нестабильных сетях."],
  ["Не базовый VLESS", "NoctisVPN делает ставку на HY2, а не на самый простой и массовый вариант подключения."],
  ["Быстрое подключение", "Меньше задержек при старте сессии, плавная работа в мобильной сети и на домашнем Wi-Fi."],
];

const advantages = [
  ["Мало пользователей", "Сервис пока не массовый, поэтому узлы не забиты большим количеством подключений."],
  ["Выше скорость", "Низкая нагрузка на серверы помогает держать быстрый отклик и ровный канал."],
  ["Чистый IP", "Айпишники меньше используются в сети, поэтому выглядят спокойнее и реже попадают под ограничения."],
  ["Простая покупка", "Выбираешь тариф, переходишь в Telegram-бота и получаешь доступ без лишних шагов."],
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="icon">
      <path d="M5 15 15 5M7 5h8v8" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="check-icon">
      <path d="m4 10.4 3.5 3.4L16 5.8" />
    </svg>
  );
}

function Logo({ small = false }: { small?: boolean }) {
  return <img className={small ? "logo-img logo-img-small" : "logo-img"} src={logoUrl} alt="Логотип NoctisVPN" />;
}

export default function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="NoctisVPN">
          <Logo small />
          <span>NoctisVPN</span>
        </a>
        <nav className="nav" aria-label="Навигация">
          <a href="#about">О нас</a>
          <a href="#tech">Технологии</a>
          <a href="#advantages">Преимущества</a>
          <a href="#plans">Тарифы</a>
        </nav>
        <a className="nav-action" href={botLink} target="_blank" rel="noreferrer">
          Купить <ArrowUpRight />
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-bg-logo" aria-hidden="true">
            <img src={logoUrl} alt="" />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="kicker">HY2 VPN / private access</p>
              <h1><span>NoctisVPN</span><br />премиальный доступ к чистой сети.</h1>
              <p className="hero-text">Небольшой VPN-сервис на Hysteria 2: меньше пользователей на узлах, выше скорость, чище IP и спокойное подключение каждый день.</p>
              <div className="hero-signal">HY2 protocol / low load / clean IP</div>
            </div>

            <div className="hero-logo-panel" aria-label="Фирменный знак NoctisVPN">
              <Logo />
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-label">01 / О нас</div>
          <div className="split-layout">
            <h2>Сначала о том,<br /><span>зачем нужен NoctisVPN.</span></h2>
            <div className="copy-stack">
              <p>NoctisVPN сделан для людей, которым нужен быстрый и аккуратный VPN без ощущения перегруженного публичного сервиса.</p>
              <p>Мы не гонимся за массовостью. Чем меньше людей сидит на одном сервисе, тем свободнее канал, ниже нагрузка на серверы и лучше ощущается скорость.</p>
              <p>Подключение простое: выбираешь тариф, открываешь Telegram-бота, получаешь доступ и добавляешь нужные устройства.</p>
            </div>
          </div>
        </section>

        <section className="section tech" id="tech">
          <div className="section-label">02 / Технологии</div>
          <div className="section-heading">
            <h2>В основе <span>HY2</span>,<br />а не базовый VLESS.</h2>
            <p>Технология выбрана под скорость, стабильность и комфорт в реальных сетях.</p>
          </div>
          <div className="line-list">
            {tech.map(([title, text], index) => (
              <div className="line-item" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section advantages" id="advantages">
          <div className="section-label">03 / Преимущества</div>
          <div className="section-heading">
            <h2>Малоизвестный сервис<br /><span>может быть быстрее.</span></h2>
            <p>Это не минус. Для VPN это часто преимущество: меньше подключений, меньше шума вокруг IP и больше свободного ресурса.</p>
          </div>
          <div className="advantage-grid">
            {advantages.map(([title, text], index) => (
              <div className="advantage" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section plans" id="plans">
          <div className="section-label">04 / Тарифы</div>
          <div className="section-heading">
            <h2>Три тарифа.<br /><span>Никакой путаницы.</span></h2>
            <p>Оплата и выдача доступа проходят через Telegram-бота NoctisVPN.</p>
          </div>
          <div className="plans-grid">
            {plans.map((plan) => (
              <article className={plan.featured ? "plan plan-featured" : "plan"} key={plan.name}>
                <div className="plan-head">
                  <h3>{plan.name}</h3>
                  {plan.featured && <span>Лучший выбор</span>}
                </div>
                <p>{plan.note}</p>
                <div className="price"><strong>{plan.price}</strong><span>₽ / мес</span></div>
                <ul>
                  <li><Check /> {plan.data} трафика</li>
                  <li><Check /> {plan.devices}</li>
                  <li><Check /> Hysteria 2 / HY2</li>
                </ul>
                <a href={botLink} target="_blank" rel="noreferrer">Подключить <ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-inner">
            <Logo small />
            <div>
              <h2>Хочешь купить?</h2>
              <p>Переходи в Telegram-бота NoctisVPN, выбирай тариф и подключайся.</p>
            </div>
            <a className="primary-btn" href={botLink} target="_blank" rel="noreferrer">Тебе сюда <ArrowUpRight /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>NoctisVPN</span>
        <a href={botLink} target="_blank" rel="noreferrer">@noctis_vpn_bot <ArrowUpRight /></a>
      </footer>
    </div>
  );
}