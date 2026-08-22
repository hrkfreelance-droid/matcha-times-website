# -*- coding: utf-8 -*-
"""Body content for each MATCHA TIMES page (V2).
Copy and product facts are drawn from the live production site
(matcha-times.com) — see FACT_CHECK_REQUIRED.md for anything left
unresolved, and IMAGE_SOURCES.md for where every photo came from.
"""

IMG = "../assets/images/live/"
LOCAL = "../assets/images/"
BR = "../assets/img/brand/"


def line(text):
    return f'<span class="line-reveal"><span>{text}</span></span>'


# ================================================================= HOME
home_body = f"""
<section class="hero">
  <div class="hero-media">
    <img src="{LOCAL}store/storefront-evening-customers.jpg" alt="MATCHA TIMES storefront glowing at dusk, with customers stepping in for a drink." width="2400" height="3200">
  </div>
  <div class="container hero-content">
    <span class="hero-eyebrow">More familiar, more fun</span>
    <h1>{line("Matcha, made")}<br>{line("for every day.")}</h1>
    <p class="lede">Rooted in Japan. Made to be enjoyed everywhere.</p>
    <div class="hero-actions">
      <a class="btn btn-primary magnetic" href="menu.html">View the Menu</a>
      <a class="btn btn-ghost magnetic" href="story.html">Our Story</a>
    </div>
  </div>
  <div class="hero-scroll-cue" aria-hidden="true"><span>Scroll</span><span class="line"></span></div>
</section>

<section class="manifesto">
  <div class="container">
    <div class="manifesto-row">
      <span class="num">01</span>
      <div>
        <h3>Authentic matcha.</h3>
        <p>100% Japanese matcha, carefully selected for origin and method — the same quality in every cup.</p>
      </div>
    </div>
    <div class="manifesto-row">
      <span class="num">02</span>
      <div>
        <h3>Designed for fun.</h3>
        <p>Matcha Taiyaki, matcha soft serve, a whole menu built to be shared as much as sipped.</p>
      </div>
    </div>
    <div class="manifesto-row">
      <span class="num">03</span>
      <div>
        <h3>Everyday joy.</h3>
        <p>Premium matcha at a friendly price — a small happiness you can reach for any day of the week.</p>
      </div>
    </div>
  </div>
</section>

<section class="pin-section" data-pin>
  <div class="pin-stage">
    <div class="pin-media figure">
      <img src="{IMG}ceremonial-tins-shizuoka-uji.jpg" alt="Ceremonial matcha tins from Shizuoka and Uji, MATCHA TIMES own product line." loading="lazy">
    </div>
    <div class="pin-caption">
      <span class="eyebrow">The matcha</span>
      <h2>One leaf, chosen by region.</h2>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Signature menu</span>
        <h2>A few places to start</h2>
      </div>
      <a class="link-underline" href="menu.html">View full menu →</a>
    </div>
    <div class="hscroll-wrap">
      <div class="hscroll-controls">
        <button class="hscroll-btn" data-hscroll="prev" aria-label="Scroll menu left">‹</button>
        <button class="hscroll-btn" data-hscroll="next" aria-label="Scroll menu right">›</button>
      </div>
      <div class="hscroll" tabindex="0" role="group" aria-label="Signature menu, scroll horizontally">
        <div class="hscroll-item">
          <div class="hscroll-media figure"><img src="{IMG}two-drinks-taiyaki-topper.jpg" alt="Two matcha drinks topped with taiyaki on a MATCHA TIMES counter." loading="lazy"></div>
          <h3>Matcha Latte</h3>
          <p>Aromatic matcha and milk, perfectly balanced.</p>
        </div>
        <div class="hscroll-item">
          <div class="hscroll-media figure"><img src="{IMG}mango-matcha-graphic.jpg" alt="Matcha Mango Latte, a tropical matcha drink." loading="lazy"></div>
          <h3>Mango Matcha Latte</h3>
          <p>Tropical mango sweetness meets matcha depth.</p>
        </div>
        <div class="hscroll-item">
          <div class="hscroll-media figure"><img src="{IMG}taiyaki-closeup.jpg" alt="Matcha Taiyaki, a fish-shaped Japanese sweet with matcha cream filling." loading="lazy"></div>
          <h3>Matcha Taiyaki</h3>
          <p>Crispy outside, melty matcha cream inside.</p>
        </div>
        <div class="hscroll-item">
          <div class="hscroll-media figure"><img src="{IMG}ceremonial-tins-label-detail.jpg" alt="Ceremonial matcha can, MATCHA TIMES own product." loading="lazy"></div>
          <h3>Ceremonial Matcha Can</h3>
          <p>Take a region's matcha home with you.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split reverse">
    <div class="split-media figure">
      <img src="{IMG}staff-portrait-smiling.jpg" alt="A smiling MATCHA TIMES staff member presenting a fresh drink." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Made in the moment</span>
      <h2>Every cup, made right in front of you.</h2>
      <p>Measured, whisked, and handed to you by the person you just ordered from — the same care whether it's your first cup or your hundredth.</p>
    </div>
  </div>
</section>

<section class="photo-story" id="photo-story">
  <div class="photo-story-media figure">
    <img src="{IMG}storefront-glass-signage.jpg" alt="MATCHA TIMES storefront with glass signage and green interior." loading="lazy">
  </div>
  <p class="photo-story-cap">A room built around a cup.</p>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Where we are</span>
        <h2>From Japan, into new cities.</h2>
      </div>
      <a class="link-underline" href="locations.html">See locations →</a>
    </div>
    <p class="lede">MATCHA TIMES currently operates directly and through franchise partners in Cambodia and Thailand, with plans to expand into Japan, the Philippines, Vietnam, and the Middle East.</p>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}kiosk-cart-storefront.jpg" alt="A branded MATCHA TIMES kiosk storefront." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">For partners</span>
      <h2>Open a MATCHA TIMES.</h2>
      <p>Simple operations and hands-on headquarters support mean you don't need prior food-service experience to run a great store.</p>
      <a class="btn btn-primary magnetic" href="fc.html">Franchise opportunities</a>
    </div>
  </div>
</section>
"""

# ================================================================ STORY
story_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Story</span>
    <h1>Matcha that everyone can enjoy, anytime.</h1>
    <p class="lede">MATCHA TIMES was born from one idea: make matcha more freely enjoyable, without losing what makes it matcha.</p>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}event-booth-crowd.jpg" alt="A crowd gathered at a MATCHA TIMES event booth." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Why MATCHA TIMES</span>
      <h2>A team that already loved matcha, built for everyone else.</h2>
      <p>In 2025, a team who had spent years promoting matcha overseas came together to build a space where authentic matcha could be enjoyed freely. MATCHA TIMES connects that tradition with a modern, everyday form.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split reverse">
    <div class="split-media figure">
      <img src="{IMG}ceremonial-tins-shizuoka-uji.jpg" alt="Ceremonial matcha tins from Shizuoka and Uji." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Our matcha</span>
      <h2>Chosen by region, not by shortcut.</h2>
      <p>We select matcha from Japan's noted tea-growing regions — Uji in Kyoto, Shizuoka, and Nishio in Aichi — for aroma, umami, and depth, and we're careful about where each cup comes from.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Our approach</span>
        <h2>Tradition on the inside. Freedom on the outside.</h2>
      </div>
    </div>
    <div class="pillars">
      <div class="pillar">
        <span class="num">01</span>
        <h3>Authenticity</h3>
        <p>100% Japanese matcha in every menu item — nothing about the leaf changes just because the format does.</p>
      </div>
      <div class="pillar">
        <span class="num">02</span>
        <h3>Accessibility</h3>
        <p>Matcha is often treated as formal or exclusive. We serve it at a friendly price, in a stylish, approachable way.</p>
      </div>
      <div class="pillar">
        <span class="num">03</span>
        <h3>Everyday joy</h3>
        <p>A small happiness in a busy day — that's the thought behind every cup we hand over.</p>
      </div>
    </div>
  </div>
</section>

<section class="photo-story" id="gallery">
  <div class="photo-story-media figure">
    <img src="{IMG}storefront-dusk-exterior.jpg" alt="MATCHA TIMES storefront exterior at dusk." loading="lazy">
  </div>
  <p class="photo-story-cap">Life at MATCHA TIMES.</p>
</section>

<section class="reveal">
  <div class="container">
    <div class="gallery-grid">
      {"".join(f'''<figure class="figure"><img src="{IMG}{p}" alt="{c}" loading="lazy"><figcaption>{c}</figcaption></figure>''' for p, c in [
        ("customer-holding-drinks.jpg", "A customer picking up a fresh order."),
        ("tote-bags-product.jpg", "MATCHA TIMES original tote bags."),
        ("two-cups-store-counter.jpg", "Two drinks ready on the store counter."),
        ("cup-closeup-hand.jpg", "A matcha drink, held and ready to go."),
        ("kiosk-cart-storefront.jpg", "A branded MATCHA TIMES kiosk storefront."),
        ("cup-closeup-counter.jpg", "A fresh cup at the counter."),
      ])}
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}event-booth-crowd.jpg" alt="A crowd gathered at a MATCHA TIMES pop-up event." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">From Japan to the world</span>
      <h2>One leaf, travelling further.</h2>
      <p>Today MATCHA TIMES operates directly and through franchise partners in Cambodia and Thailand, with Japan, the Philippines, Vietnam, and the Middle East next. See where we are on the <a class="link-underline" href="locations.html">Locations</a> page.</p>
    </div>
  </div>
</section>
"""

# ================================================================= MENU
def _menu_item(name, desc, tags, img=None, img_alt=""):
    if img:
        return f"""<div class="menu-item">
          <div class="menu-item-media"><img src="{img}" alt="{img_alt}" loading="lazy"></div>
          <div>
            <div class="menu-item-name">{name}</div>
            <p class="menu-item-desc">{desc}</p>
            <div class="menu-item-tags">{"".join(f"<span>{t}</span>" for t in tags)}</div>
          </div>
        </div>"""
    return f"""<div class="menu-item no-photo">
          <div>
            <div class="menu-item-name">{name}</div>
            <p class="menu-item-desc">{desc}</p>
            <div class="menu-item-tags">{"".join(f"<span>{t}</span>" for t in tags)}</div>
          </div>
        </div>"""


menu_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Menu</span>
    <h1>The same leaf, a few different ways.</h1>
    <p class="lede">Menu and pricing can vary by store — ask in person for what's local to you.</p>
  </div>
</section>

<div class="menu-filter" data-menu-filter role="group" aria-label="Filter menu by category">
  <div class="container" style="display:flex;gap:0.6rem;flex-wrap:wrap;padding-inline:0;width:100%;">
    <button class="filter-chip" aria-pressed="true" data-target="all">All</button>
    <button class="filter-chip" aria-pressed="false" data-target="drinks">Drinks</button>
    <button class="filter-chip" aria-pressed="false" data-target="sweets">Ice Cream &amp; Snacks</button>
    <button class="filter-chip" aria-pressed="false" data-target="products">Matcha &amp; Related Products</button>
  </div>
</div>

<section class="container">
  <div class="menu-category" id="drinks" data-category="drinks">
    <div class="menu-category-head">
      <span class="eyebrow">Drinks</span>
      <h2>Enjoy a sunny day with MATCHA TIMES</h2>
    </div>
    <div class="menu-items">
      {_menu_item("Matcha Latte", "A classic cup combining fragrant matcha with creamy milk.", ["Matcha"], IMG+"two-drinks-taiyaki-topper.jpg", "Iced matcha latte in a MATCHA TIMES cup.")}
      {_menu_item("Strawberry Matcha Latte", "A vibrant flavor combining sweet and sour strawberries with matcha.", ["Matcha", "Fruit"])}
      {_menu_item("Mango Matcha Latte", "A tropical blend of sweet mango and the depth of matcha.", ["Matcha", "Fruit"], IMG+"mango-matcha-graphic.jpg", "Mango matcha latte, a tropical matcha drink.")}
      {_menu_item("Chocolate Matcha Latte", "A rich marriage of chocolate and matcha, sweet with a slight bitterness.", ["Matcha"])}
      {_menu_item("Coconut Matcha Latte", "A mellow harmony of coconut and matcha, with a tropical feel.", ["Matcha"])}
      {_menu_item("Yuzu Matcha Soda", "A refreshing drink pairing matcha with yuzu aroma and mild carbonation.", ["Matcha", "Refresher"])}
      {_menu_item("Espresso Matcha", "A luxurious blend of strong espresso and matcha, for grown-up tastes.", ["Matcha", "Coffee"])}
      {_menu_item("Matcha Melon Latte", "A refreshing, nostalgic melon sweetness paired with matcha.", ["Matcha", "Fruit"])}
      {_menu_item("Peach Matcha Latte", "A gentle flavor combining juicy peach sweetness with matcha.", ["Matcha", "Fruit"])}
      {_menu_item("Azuki Matcha Latte", "A traditional cup balancing plump azuki bean sweetness with matcha.", ["Matcha"])}
    </div>
  </div>

  <div class="menu-category" id="sweets" data-category="sweets">
    <div class="menu-category-head">
      <span class="eyebrow">Ice Cream &amp; Snacks</span>
      <h2>Matcha sweets, done properly</h2>
    </div>
    <div class="menu-items">
      {_menu_item("Matcha Taiyaki", "Crispy outside, melty matcha cream inside — a popular traditional sweet.", ["Snack", "Matcha"], IMG+"taiyaki-closeup.jpg", "Matcha Taiyaki, a fish-shaped Japanese sweet with matcha cream filling.")}
      {_menu_item("Matcha Soft Serve", "Rich matcha flavor with a smooth texture and refreshing finish.", ["Ice Cream", "Matcha"])}
      {_menu_item("Honey Roasted Sweet Potato", "A nostalgic, sweet side that pairs well with any matcha drink.", ["Snack"])}
      {_menu_item("Matcha Roll Cake", "Fluffy matcha sponge wrapped around gentle matcha cream.", ["Dessert"])}
      {_menu_item("Matcha Daifuku", "Soft mochi filled with matcha paste and cream.", ["Dessert"])}
      {_menu_item("Matcha Dorayaki", "Soft cake layered with matcha cream, a traditional snack.", ["Dessert"])}
      {_menu_item("Matcha Yokan", "A firm, classic sweet with a deep matcha aroma.", ["Dessert"])}
      {_menu_item("Matcha Warabi Mochi", "Chewy warabi mochi served with matcha powder and syrup.", ["Dessert"])}
      {_menu_item("Matcha Cookies", "Crispy, fragrant, and easy to bring home as a gift.", ["Snack"])}
      {_menu_item("Matcha Tiramisu", "Layers of matcha mascarpone cream for a refined dessert.", ["Dessert"])}
    </div>
  </div>

  <div class="menu-category" id="products" data-category="products">
    <div class="menu-category-head">
      <span class="eyebrow">Matcha &amp; Related Products</span>
      <h2>Everyday, everywhere with matcha</h2>
    </div>
    <div class="menu-items">
      {_menu_item("Ceremonial Matcha Can — Uji, Kyoto", "Premium Uji matcha with a fragrant, refined taste.", ["Matcha", "Retail"], IMG+"ceremonial-tins-shizuoka-uji.jpg", "Ceremonial matcha tins from Shizuoka and Uji.")}
      {_menu_item("Ceremonial Matcha Can — Shizuoka", "Soft astringency and a refreshing aroma from Shizuoka tea.", ["Matcha", "Retail"], IMG+"ceremonial-tins-label-detail.jpg", "Ceremonial matcha can label detail.")}
      {_menu_item("Ceremonial Matcha Can — Nishio, Aichi", "Rich and mellow, from traditional Nishio matcha craftsmanship.", ["Matcha", "Retail"])}
      {_menu_item("Original Matcha Can", "High-quality, reasonably priced matcha selected by MATCHA TIMES.", ["Matcha", "Retail"])}
      {_menu_item("Tea Bowl", "A comfortable, rounded Japanese-modern bowl for enjoying matcha.", ["Tool"])}
      {_menu_item("Chasen (Bamboo Whisk)", "A flexible bamboo whisk for frothing matcha and drawing out its aroma.", ["Tool"])}
      {_menu_item("Chasen Holder", "A Japanese-style holder for your bamboo whisk.", ["Tool"])}
      {_menu_item("MATCHA TIMES Original Bag", "An eco-friendly tote in natural fabric with our green logo.", ["Retail"], IMG+"tote-bags-product.jpg", "MATCHA TIMES original tote bags.")}
      {_menu_item("MATCHA TIMES Pin Badge", 'Small original designs, including a "Matcha Lover" badge.', ["Retail"])}
      {_menu_item("MATCHA TIMES Gift Box", "A limited set with matcha cans, chasen, and badges — ready to give.", ["Retail"])}
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container text-center">
    <span class="eyebrow">Craving one already?</span>
    <h2>Find your nearest MATCHA TIMES.</h2>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary magnetic" href="locations.html">Find a store</a>
    </div>
  </div>
</section>
"""

# ============================================================ LOCATIONS
locations_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Locations</span>
    <h1>From Japan, outward.</h1>
    <p class="lede">Every MATCHA TIMES pours matcha chosen from Japan's tea-growing regions — sourced in Japan, served wherever we open next.</p>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}kiosk-cart-storefront.jpg" alt="A branded MATCHA TIMES kiosk storefront." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Operating now</span>
      <h2>Cambodia &amp; Thailand</h2>
      <p>MATCHA TIMES currently operates directly and through franchise partners in Cambodia and Thailand.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split reverse">
    <div class="split-media figure">
      <img src="{IMG}event-booth-crowd.jpg" alt="A crowd gathered at a MATCHA TIMES pop-up event." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Coming next</span>
      <h2>Japan, the Philippines, Vietnam &amp; the Middle East</h2>
      <p>These are the markets MATCHA TIMES is actively working to expand into next. Timing and exact openings are still developing — check with us directly for the latest.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container text-center" style="max-width:64ch;margin-inline:auto;">
    <span class="eyebrow">Looking for a store</span>
    <h2>We're happy to point you to the nearest cup.</h2>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary magnetic" href="contacts.html">Ask about a location</a>
      <a class="btn btn-ghost magnetic" href="fc.html">Open one yourself</a>
    </div>
  </div>
</section>
"""

# ============================================================= FRANCHISE
fc_body = f"""
<section class="page-intro fc-hero">
  <div class="container">
    <span class="eyebrow">For partners</span>
    <h1>Join us in growing a globally loved matcha brand.</h1>
    <p class="lede">MATCHA TIMES reinterprets Japan's matcha culture for modern lifestyles — not just a café, but a lifestyle brand built on simple operations and hands-on support.</p>
    <div class="hero-actions" style="margin-top:var(--space-3);">
      <a class="btn btn-primary magnetic" href="contacts.html">Start a conversation</a>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="figure page-hero-media">
      <img src="{IMG}storefront-glass-signage.jpg" alt="MATCHA TIMES storefront with glass signage." loading="lazy">
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}two-cups-taiyaki-topper.jpg" alt="Two MATCHA TIMES drinks topped with taiyaki." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">The brand</span>
      <h2>A menu built to travel — and to be shared.</h2>
      <p>Matcha Strawberry Latte and Matcha Taiyaki are already popular on social media for how they look as much as how they taste. All matcha is 100% domestically sourced from partnered Japanese tea farms.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Why partners choose us</span>
        <h2>Product strength &amp; support</h2>
      </div>
    </div>
    <div class="fc-pillars">
      <div class="fc-pillar">
        <span class="num">01</span>
        <h3>Commitment to authenticity</h3>
        <p>All matcha is 100% Japanese, carefully selected for origin and method — the same quality behind every cup, everywhere we open.</p>
      </div>
      <div class="fc-pillar">
        <span class="num">02</span>
        <h3>Designed for fun</h3>
        <p>Visually striking, shareable products like Matcha Taiyaki and matcha ice cream, built for a generation that photographs what it enjoys.</p>
      </div>
      <div class="fc-pillar">
        <span class="num">03</span>
        <h3>Accessible luxury</h3>
        <p>Premium matcha at a friendly price. Simple operations and headquarters support mean no prior food-service experience is required.</p>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">From our team</span>
        <h2>What it's like on the inside</h2>
      </div>
    </div>
    <div class="values-list">
      <div class="value-row">
        <h3>Cheat — Bangkok, Thailand</h3>
        <p>"When first-time customers leave saying, 'I'll come again,' I feel proud to be part of MATCHA TIMES."</p>
      </div>
      <div class="value-row">
        <h3>Mori — Tokyo</h3>
        <p>"I feel proud to work with authentic matcha. Seeing a customer smile in one sip makes me feel I'm doing a good job."</p>
      </div>
      <div class="value-row">
        <h3>Kyoko — Tokyo</h3>
        <p>"MATCHA TIMES isn't just a café. Its philosophy — make everyday life enjoyable with matcha — resonates with us as staff too."</p>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container fc-cta">
    <h2>Applications are open now.</h2>
    <p class="lede" style="margin-inline:auto;">If you share our vision and want to bring matcha's charm to a new city, reach out through the contact page and select "Franchise."</p>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary magnetic" href="contacts.html">Contact us about franchising</a>
    </div>
  </div>
</section>
"""

# =============================================================== CONTACT
contact_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Contact</span>
    <h1>Let's talk matcha.</h1>
    <p class="lede">For product questions, media inquiries, collaboration requests, or franchise inquiries — send us a note below. Replies can take a little longer depending on the topic.</p>
  </div>
</section>

<section class="container">
  <div class="contact-tabs" data-contact-tabs role="tablist" aria-label="Contact topic">
    <button class="contact-tab" role="tab" aria-selected="true" data-topic-value="general" data-topic-intro="Questions about a drink, a store visit, or anything else.">
      <span class="tab-label">General</span>
      <span class="tab-sub">Product &amp; general questions</span>
    </button>
    <button class="contact-tab" role="tab" aria-selected="false" data-topic-value="media" data-topic-intro="Press, media, or collaboration ideas — tell us your outlet or concept.">
      <span class="tab-label">Media &amp; Collaboration</span>
      <span class="tab-sub">Press &amp; partnerships</span>
    </button>
    <button class="contact-tab" role="tab" aria-selected="false" data-topic-value="franchise" data-topic-intro="Interested in opening a MATCHA TIMES? Tell us about your market.">
      <span class="tab-label">Franchise</span>
      <span class="tab-sub">Open a location</span>
    </button>
  </div>

  <div class="contact-layout">
    <div class="contact-info">
      <h3>Before you write in</h3>
      <p data-topic-intro>Questions about a drink, a store visit, or anything else.</p>
      <hr class="rule">
      <h3>MATCHA TIMES Co., Ltd.</h3>
      <address>
        2-4-11 Honcho, Nakano-ku, Tokyo 164-0012, Japan<br>
        <a href="mailto:info@matcha-times.com">info@matcha-times.com</a>
      </address>
    </div>

    <div>
      <form id="contact-form" action="https://matcha-times.com/PHPMailer-master/send_mail.php?lang=en" method="post" novalidate>
        <div class="field">
          <label for="topic">Topic</label>
          <select id="topic" name="topic">
            <option value="general">General</option>
            <option value="media">Media &amp; Collaboration</option>
            <option value="franchise">Franchise</option>
          </select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="name">Name</label>
            <input id="name" name="name" type="text" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="email" required>
          </div>
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="messagge" required></textarea>
        </div>
        <button class="btn btn-primary magnetic" type="submit">Send message</button>
        <p class="form-note">By sending this, you're okay with us replying to the email above.</p>
      </form>
      <div data-form-confirm hidden tabindex="-1">
        <h3>Thank you so matcha.</h3>
        <p>Your message has been noted. We'll be in touch soon.</p>
      </div>
    </div>
  </div>
</section>
"""

PAGES = {
    "index.html": ("Home", "Authentic Japanese matcha, poured for everyday life. Explore MATCHA TIMES drinks, sweets, and stores.", home_body),
    "story.html": ("Story", "The story behind MATCHA TIMES — matcha chosen from Japan's tea regions, made for everyday joy.", story_body),
    "menu.html": ("Menu", "Drinks, ice cream & snacks, and matcha & related products from MATCHA TIMES.", menu_body),
    "locations.html": ("Locations", "Where to find MATCHA TIMES today, and where we're headed next.", locations_body),
    "fc.html": ("Franchise", "Partner with MATCHA TIMES and bring authentic Japanese matcha to your city.", fc_body),
    "contacts.html": ("Contact", "Get in touch with MATCHA TIMES about products, media, collaborations, or franchising.", contact_body),
}
