# -*- coding: utf-8 -*-
"""Body content for each MATCHA TIMES page. Imported by build.py."""

IMG = "../assets/images/"
BR = "../assets/img/brand/"

# ---------------------------------------------------------------- HOME
home_body = f"""
<section class="hero">
  <div class="hero-media">
    <img src="{IMG}store/storefront-evening-customers.jpg" alt="MATCHA TIMES storefront glowing at dusk, with customers stepping in for a drink." width="2400" height="3200">
  </div>
  <div class="container hero-content">
    <span class="hero-eyebrow">100% Japanese Matcha</span>
    <h1>More familiar,<br>more fun.</h1>
    <p class="lede">Authentic matcha from Japan, poured for everyday life — playful drinks and sweets for a calm, cheerful moment in your day.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="menu.html">View the Menu</a>
      <a class="btn btn-ghost" href="about.html">Our Story</a>
    </div>
  </div>
  <div class="hero-scroll-cue" aria-hidden="true"><span>Scroll</span><span class="line"></span></div>
</section>

<section class="statement reveal">
  <div class="container">
    <p>Matcha has a long history and a deep, authentic flavor. At MATCHA TIMES we honor <em>tradition</em> while leaving room for how <em>you</em> like to enjoy it.</p>
  </div>
</section>

<section class="finder reveal" data-finder>
  <div class="container">
    <div class="finder-head">
      <span class="eyebrow">Pick a mood</span>
      <h2>What kind of matcha day is it?</h2>
      <p>Four moods, four ways in — tap one and we'll point you to a cup worth trying today.</p>
    </div>
    <div class="finder-grid" role="group" aria-label="Choose a mood to see a matching drink">
      <button type="button" class="mood-btn" aria-pressed="true"
        data-title="Iced Matcha Latte" data-img="{IMG}product/counter-three-drinks.jpg" data-img-alt="Iced matcha latte in a MATCHA TIMES cup, layered green over milk."
        data-desc="Stone-ground matcha over cold milk and ice — bright, grassy, and wide awake." data-href="menu.html#drinks">
        <span class="mood-emoji" aria-hidden="true">🌿</span>
        <span class="mood-label">Refresh &amp; Go</span>
        <span class="mood-sub">Bright, cold, on your way out</span>
      </button>
      <button type="button" class="mood-btn" aria-pressed="false"
        data-title="Matcha Taiyaki" data-img="{IMG}product/cups-taiyaki-topper.jpg" data-img-alt="A taiyaki fish-shaped cake resting on top of two matcha cups."
        data-desc="Our fish-shaped taiyaki, warm and lightly crisp, perched right on your cup." data-href="menu.html#snacks">
        <span class="mood-emoji" aria-hidden="true">🐟</span>
        <span class="mood-label">Playful &amp; Sweet</span>
        <span class="mood-sub">A little treat, a little fun</span>
      </button>
      <button type="button" class="mood-btn" aria-pressed="false"
        data-title="Hojicha Latte" data-img="{IMG}product/cups-taiyaki-topper.jpg" data-img-alt="A warm hojicha or matcha latte cup, MATCHA TIMES branded."
        data-desc="Roasted, toasty, and gentle — the slow-down cup for a quieter afternoon." data-href="menu.html#drinks">
        <span class="mood-emoji" aria-hidden="true">☕</span>
        <span class="mood-label">Cozy &amp; Calm</span>
        <span class="mood-sub">Something warm, something slow</span>
      </button>
      <button type="button" class="mood-btn" aria-pressed="false"
        data-title="Ceremonial Matcha &amp; Chasen" data-img="{IMG}store/retail-shelf-matcha-goods.jpg" data-img-alt="Shelf of matcha tins, bamboo whisks and matcha merchandise."
        data-desc="Take the ritual home — ceremonial-grade tins and a proper bamboo chasen." data-href="menu.html#goods">
        <span class="mood-emoji" aria-hidden="true">🍵</span>
        <span class="mood-label">Something New</span>
        <span class="mood-sub">Bring matcha home with you</span>
      </button>
    </div>
    <div class="finder-result" hidden>
      <img src="" alt="">
      <div>
        <h3></h3>
        <p></p>
        <a class="link-underline" href="menu.html">See it on the menu →</a>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container origin-stack">
    <div class="split">
      <div class="split-media figure">
        <img src="{IMG}gallery/team-group-indoor.jpg" alt="Guests in kimono sharing matcha drinks inside a Japanese-style tea room." loading="lazy">
      </div>
      <div class="split-text">
        <span class="eyebrow">Sourced from Japan</span>
        <h2>Matcha with real roots.</h2>
        <p>Our matcha is sourced from Hamachaen, a Japanese tea house established in 1865. Generations of stone-milling and shade-growing sit behind every cup we pour — the same care, just made easier to reach.</p>
        <a class="link-underline" href="about.html">Read about our roots →</a>
      </div>
    </div>
    <div class="split reverse">
      <div class="split-media figure">
        <img src="{IMG}store/retail-shelf-matcha-goods.jpg" alt="Shelf of ceremonial matcha tins and bamboo whisks at a MATCHA TIMES store." loading="lazy">
      </div>
      <div class="split-text">
        <span class="eyebrow">Tradition, kept close</span>
        <h2>Tools of the trade, on your counter.</h2>
        <p>Ceremonial-grade tins and hand-tied bamboo chasen sit right beside the drinks menu — for anyone who wants to take the ritual home, not just the cup.</p>
        <a class="link-underline" href="menu.html#goods">Browse matcha &amp; goods →</a>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">On the menu</span>
        <h2>A few favorites to start with</h2>
      </div>
      <a class="link-underline" href="menu.html">View full menu →</a>
    </div>
    <div class="menu-preview-list">
      <div class="menu-preview-row">
        <span class="idx">01</span>
        <span class="name">Matcha Latte Signature</span>
        <span class="desc">Our house matcha, milk, and just enough ice.</span>
        <span class="tag">Drinks</span>
      </div>
      <div class="menu-preview-row">
        <span class="idx">02</span>
        <span class="name">Hojicha Latte Bold</span>
        <span class="desc">Roasted green tea, deep and toasty, light on sweetness.</span>
        <span class="tag">Drinks</span>
      </div>
      <div class="menu-preview-row">
        <span class="idx">03</span>
        <span class="name">Matcha Taiyaki</span>
        <span class="desc">Fish-shaped cake, crisp outside, matcha custard within.</span>
        <span class="tag">Snacks</span>
      </div>
      <div class="menu-preview-row">
        <span class="idx">04</span>
        <span class="name">Ceremonial Matcha Tin</span>
        <span class="desc">Stone-ground matcha to whisk at home, from Hamachaen.</span>
        <span class="tag">Goods</span>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">In the wild</span>
        <h2>Life at MATCHA TIMES</h2>
      </div>
      <a class="link-underline" href="gallery.html">Full gallery →</a>
    </div>
    <div class="photo-band">
      <figure class="figure"><img src="{IMG}gallery/storefront-group-daytime.jpg" alt="Friends gathered outside a MATCHA TIMES storefront." loading="lazy"></figure>
      <figure class="figure"><img src="{IMG}product/counter-three-drinks.jpg" alt="Three iced drinks lined up on a wooden counter." loading="lazy"></figure>
      <figure class="figure"><img src="{IMG}gallery/customers-drink-selfie.jpg" alt="A customer taking a selfie with a matcha drink." loading="lazy"></figure>
      <figure class="figure"><img src="{IMG}gallery/store-interior-view.jpg" alt="Warm wood interior of a MATCHA TIMES store." loading="lazy"></figure>
      <figure class="figure"><img src="{IMG}gallery/team-group-table.jpg" alt="A group sharing matcha drinks around a small table." loading="lazy"></figure>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split reverse">
    <div class="split-media figure">
      <img src="{IMG}store/storefront-signage-standee.jpg" alt="MATCHA TIMES storefront signage and standee display." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">For partners</span>
      <h2>Bring MATCHA TIMES to your city.</h2>
      <p>We build every store around the same idea: real Japanese matcha, made approachable. If that sounds like your next move, we'd like to hear from you.</p>
      <a class="btn btn-primary" href="fc.html">Explore franchising</a>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container text-center">
    <span class="eyebrow">Say hello</span>
    <h2>Questions, press, or just saying thanks &mdash; matcha?</h2>
    <p class="lede" style="margin-inline:auto;">We read everything that comes through the contact page, from product questions to franchise interest.</p>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary" href="contacts.html">Get in touch</a>
    </div>
  </div>
</section>
"""

# ---------------------------------------------------------------- ABOUT
about_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">About MATCHA TIMES</span>
    <h1>Real matcha, made for real life.</h1>
    <p class="lede">We're not here to make matcha precious. We're here to make it part of your ordinary day — the errand, the study break, the walk with a friend.</p>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}gallery/team-group-indoor.jpg" alt="Guests in kimono enjoying matcha drinks in a tatami tea room." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Japanese matcha</span>
      <h2>Grown, shaded, and stone-ground in Japan.</h2>
      <p>Our matcha comes from Hamachaen, a Japanese tea house established in 1865. The leaves are shade-grown, steamed, and stone-milled the traditional way — the part of matcha that can't be rushed, no matter how fast the cup in front of you gets made.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split reverse">
    <div class="split-media figure">
      <img src="{IMG}store/retail-shelf-matcha-goods.jpg" alt="Bamboo chasen whisks and matcha tins displayed on a store shelf." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Tradition and modern, together</span>
      <h2>We keep the ritual. We drop the formality.</h2>
      <p>A hand-tied bamboo chasen still whisks every ceremonial bowl. But you'll also find matcha in cold cups, soft serve, and fish-shaped cakes — because tradition and fun were never supposed to be opposites.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}product/counter-three-drinks.jpg" alt="Three drinks including iced matcha lined up on a wooden store counter." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Everyday enjoyment</span>
      <h2>Matcha for a Tuesday, not just a ceremony.</h2>
      <p>Most people meet matcha for the first time in a cup, not a tea room — so that's where we start too. A calm, cheerful moment you can pick up on the way to wherever you're already going.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">What we believe</span>
        <h2>Three things we don't compromise on</h2>
      </div>
    </div>
    <div class="pillars">
      <div class="pillar">
        <span class="num">01</span>
        <h3>Authenticity</h3>
        <p>Real Japanese matcha, sourced from a tea house with a history longer than most countries' independence. No shortcuts on the leaf.</p>
      </div>
      <div class="pillar">
        <span class="num">02</span>
        <h3>Everyday ease</h3>
        <p>Matcha shouldn't require an occasion. We make it as easy to enjoy on a Tuesday as it is on a celebration.</p>
      </div>
      <div class="pillar">
        <span class="num">03</span>
        <h3>Playfulness</h3>
        <p>Taiyaki toppers, soft serve, a Sakura Sky cup — matcha gets to be a little fun without losing what makes it matcha.</p>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container text-center">
    <span class="eyebrow">Thank you so matcha</span>
    <h2>Come taste the difference for yourself.</h2>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary" href="menu.html">See the menu</a>
      <a class="btn btn-ghost" href="gallery.html">See the gallery</a>
    </div>
  </div>
</section>
"""

# ---------------------------------------------------------------- MENU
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
    <h1>Matcha, styled a few different ways.</h1>
    <p class="lede">Everything starts with the same stone-ground Japanese matcha. Where it goes from there is up to you.</p>
  </div>
</section>

<div class="menu-filter" data-menu-filter role="group" aria-label="Filter menu by category">
  <div class="container" style="display:flex;gap:0.6rem;flex-wrap:wrap;padding-inline:0;width:100%;">
    <button class="filter-chip" aria-pressed="true" data-target="all">All</button>
    <button class="filter-chip" aria-pressed="false" data-target="drinks">Drinks</button>
    <button class="filter-chip" aria-pressed="false" data-target="snacks">Ice Cream &amp; Snacks</button>
    <button class="filter-chip" aria-pressed="false" data-target="goods">Matcha &amp; Related Products</button>
  </div>
</div>

<section class="container">
  <div class="menu-category" id="drinks" data-category="drinks">
    <div class="menu-category-head">
      <span class="eyebrow">Drinks</span>
      <h2>Hot, iced, and everything between</h2>
      <p class="lede">Matcha lattes built the traditional way, plus roasted hojicha and a few playful refreshers.</p>
    </div>
    <div class="menu-items">
      {_menu_item("Matcha Latte Signature", "Our house matcha whisked with milk, served over ice or hot.", ["Matcha", "Iced or Hot"], IMG+"product/counter-three-drinks.jpg", "Iced matcha latte in a MATCHA TIMES cup.")}
      {_menu_item("Matcha Latte Single Origin", "A slower, single-origin matcha for a more focused, grassy cup.", ["Matcha", "Single Origin"])}
      {_menu_item("Hojicha Latte Bold", "Roasted green tea, deep and toasty, light on sweetness.", ["Hojicha", "Iced or Hot"], IMG+"product/cups-taiyaki-topper.jpg", "Two lidded cups on a wooden counter, one holding a roasted tea latte.")}
      {_menu_item("Matcha Cloud", "Matcha topped with a soft, airy milk foam cloud.", ["Matcha", "Iced"])}
      {_menu_item("Sakura Sky Cup Matcha", "A seasonal matcha cup layered for a softer, sweeter finish.", ["Matcha", "Seasonal"])}
      {_menu_item("Thai Tea Matcha", "Matcha meets Thai tea for a two-tone, two-flavor cup.", ["Matcha", "Fusion"])}
      {_menu_item("Caffe Latte", "For the table's one non-matcha order.", ["Coffee"])}
      {_menu_item("Japanese Yuzu Refresher", "Bright, citrusy, and built for a hot afternoon.", ["Refresher", "Iced"])}
      {_menu_item("Coconut Tonic", "Light, fizzy, and coconut-forward.", ["Refresher", "Iced"])}
    </div>
  </div>

  <div class="menu-category" id="snacks" data-category="snacks">
    <div class="menu-category-head">
      <span class="eyebrow">Ice Cream &amp; Snacks</span>
      <h2>Something to go with your cup</h2>
      <p class="lede">Fish-shaped taiyaki, matcha soft serve, and a few sweets built to share.</p>
    </div>
    <div class="menu-items">
      {_menu_item("Matcha Taiyaki", "Our fish-shaped taiyaki with a matcha custard filling.", ["Snack", "Matcha"], IMG+"product/cups-taiyaki-topper.jpg", "A taiyaki fish-shaped cake resting on top of a matcha cup.")}
      {_menu_item("Original Taiyaki", "The classic version, sweet red bean inside a crisp shell.", ["Snack"])}
      {_menu_item("Matcha Soft Serve", "Stone-ground matcha, churned soft and served straight up.", ["Ice Cream", "Matcha"])}
      {_menu_item("Matcha Oreo", "Matcha soft serve layered with crushed Oreo.", ["Ice Cream"])}
      {_menu_item("Matcha Cream Cheese Tiramisu", "A matcha take on tiramisu, layered with cream cheese.", ["Dessert", "Matcha"])}
    </div>
  </div>

  <div class="menu-category" id="goods" data-category="goods">
    <div class="menu-category-head">
      <span class="eyebrow">Matcha &amp; Related Products</span>
      <h2>Take the ritual home</h2>
      <p class="lede">Ceremonial-grade matcha and the traditional tools to prepare it yourself.</p>
    </div>
    <div class="menu-items">
      {_menu_item("Ceremonial Matcha Tin", "Stone-ground ceremonial matcha from Hamachaen, ready to whisk at home.", ["Matcha", "Retail"], IMG+"store/retail-shelf-matcha-goods.jpg", "Matcha tins and bamboo whisks displayed on a shelf.")}
      {_menu_item("Bamboo Chasen Whisk", "A traditional hand-tied bamboo whisk for preparing matcha at home.", ["Tool", "Retail"])}
      {_menu_item("MATCHA TIMES Merch", "Totes, caps, and small goods for everyday matcha carrying.", ["Retail"])}
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container text-center">
    <span class="eyebrow">Craving one already?</span>
    <h2>Find your nearest MATCHA TIMES.</h2>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary" href="contacts.html">Find a store</a>
    </div>
  </div>
</section>
"""

# ---------------------------------------------------------------- GALLERY
_gallery_items = [
    ("product/counter-three-drinks.jpg", "Three drinks, one counter", "An iced coffee and two matcha lattes, ready to go."),
    ("store/storefront-evening-customers.jpg", "Evening at the storefront", "Warm light spilling out onto the street after dark."),
    ("gallery/storefront-group-daytime.jpg", "Regulars stopping by", "Friends gathered outside for an afternoon matcha."),
    ("product/cups-taiyaki-topper.jpg", "Taiyaki on top", "Our fish-shaped taiyaki, perched right on the lid."),
    ("gallery/store-interior-view.jpg", "Inside the store", "Warm wood tones and a menu board behind the counter."),
    ("store/retail-shelf-matcha-goods.jpg", "The retail wall", "Ceremonial tins, chasen whisks, and small matcha goods."),
    ("gallery/customers-drink-selfie.jpg", "A quick selfie", "A customer with a fresh matcha in hand."),
    ("gallery/team-group-indoor.jpg", "Tea room moment", "Guests in kimono sharing matcha in a tatami room."),
    ("gallery/team-group-table.jpg", "Around the table", "A shared round of drinks between friends."),
    ("store/storefront-signage-standee.jpg", "Storefront signage", "The MATCHA TIMES sign and standee out front."),
    ("gallery/billboard-sunset.jpg", "Billboard at sunset", "MATCHA TIMES advertising along the roadside at dusk."),
    ("gallery/team-selfie-group.jpg", "Behind the counter", "The team taking a moment between orders."),
    ("team/staff-training-counter.jpg", "Training day", "Walking a partner team through the counter workflow."),
    ("gallery/billboard-ad-daytime.jpg", "On the way into town", "A MATCHA TIMES billboard greeting the daily commute."),
]

def _gallery_figure(path, title, caption):
    full = IMG + path
    return f"""<figure class="figure">
      <button type="button" class="gallery-open" data-full="{full}" data-alt="{caption}" data-caption="{title} — {caption}">
        <img src="{full}" alt="{caption}" loading="lazy">
      </button>
      <span class="gallery-cap">{title}</span>
    </figure>"""

gallery_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Gallery</span>
    <h1>MATCHA TIMES, in pictures.</h1>
    <p class="lede">Real stores, real cups, real people — a running record of what it's actually like to stop by.</p>
  </div>
</section>

<section class="container">
  <div class="gallery-grid">
    {''.join(_gallery_figure(p, t, c) for p, t, c in _gallery_items)}
  </div>
</section>

<div class="lightbox" data-open="false" role="dialog" aria-modal="true" aria-label="Photo viewer">
  <button type="button" class="lightbox-close" aria-label="Close photo viewer">✕</button>
  <button type="button" class="lightbox-prev" aria-label="Previous photo">‹</button>
  <button type="button" class="lightbox-next" aria-label="Next photo">›</button>
  <figure class="lightbox-figure">
    <img src="" alt="">
    <figcaption class="lightbox-cap"></figcaption>
  </figure>
</div>
"""

# ---------------------------------------------------------------- FRANCHISE
fc_body = f"""
<section class="page-intro fc-hero">
  <div class="container">
    <span class="eyebrow">For partners</span>
    <h1>Bring MATCHA TIMES to your city.</h1>
    <p class="lede">We're looking for partners who want to build something real — not just open a store, but bring authentic Japanese matcha somewhere it hasn't been easy to find.</p>
    <div class="hero-actions" style="margin-top:var(--space-3);">
      <a class="btn btn-primary" href="contacts.html">Start a conversation</a>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="figure page-hero-media">
      <img src="{IMG}store/storefront-signage-standee.jpg" alt="MATCHA TIMES storefront signage and standee at a partner location." loading="lazy">
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Why partners choose us</span>
        <h2>Built to be authentic and easy to run</h2>
      </div>
    </div>
    <div class="fc-pillars">
      <div class="fc-pillar">
        <span class="num">01</span>
        <h3>Authenticity</h3>
        <p>Every partner store pours the same Hamachaen-sourced matcha we started with — no diluted recipe for the sake of scale.</p>
      </div>
      <div class="fc-pillar">
        <span class="num">02</span>
        <h3>Designed for fun</h3>
        <p>A menu and a store experience built to be playful and photogenic, not just another tea counter.</p>
      </div>
      <div class="fc-pillar">
        <span class="num">03</span>
        <h3>Accessible to run</h3>
        <p>A tested counter workflow and hands-on training, so your team can be confident from week one.</p>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container split">
    <div class="split-media figure">
      <img src="{IMG}team/staff-training-counter.jpg" alt="MATCHA TIMES team walking through counter workflow with a partner team." loading="lazy">
    </div>
    <div class="split-text">
      <span class="eyebrow">Hands-on support</span>
      <h2>We train your team at the counter, not just in a manual.</h2>
      <p>From drink build to service flow, our team works alongside yours until the workflow feels natural — because a great cup still depends on the person making it.</p>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">How it works</span>
        <h2>Four steps to opening</h2>
      </div>
    </div>
    <div class="fc-steps">
      <div class="fc-step">
        <div>
          <h3>Tell us about your market</h3>
          <p>Share your city, your space, and what draws you to MATCHA TIMES. We'll follow up to learn more.</p>
        </div>
      </div>
      <div class="fc-step">
        <div>
          <h3>Review &amp; alignment</h3>
          <p>We walk through the model together and make sure it's the right fit on both sides.</p>
        </div>
      </div>
      <div class="fc-step">
        <div>
          <h3>Build &amp; train</h3>
          <p>Store design, sourcing, and hands-on counter training with your team before opening day.</p>
        </div>
      </div>
      <div class="fc-step">
        <div>
          <h3>Open &amp; grow</h3>
          <p>We stay close after launch — menu updates, ongoing support, and a shared standard for every cup.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="reveal">
  <div class="container fc-cta">
    <h2>Ready to talk?</h2>
    <p class="lede" style="margin-inline:auto;">Reach out through the contact page and select "Franchise" — we'll take it from there.</p>
    <div class="hero-actions" style="justify-content:center;margin-top:var(--space-3);">
      <a class="btn btn-primary" href="contacts.html">Contact us about franchising</a>
    </div>
  </div>
</section>
"""

# ---------------------------------------------------------------- CONTACT
contact_body = f"""
<section class="page-intro">
  <div class="container">
    <span class="eyebrow">Contact</span>
    <h1>Let's talk matcha.</h1>
    <p class="lede">Whatever brings you here — a product question, a press request, a collaboration idea, or franchise interest — pick the topic below and send us a note.</p>
  </div>
</section>

<section class="container">
  <div class="contact-tabs" data-contact-tabs role="tablist" aria-label="Contact topic">
    <button class="contact-tab" role="tab" aria-selected="true" data-topic-value="product" data-topic-intro="Ask about a drink, an ingredient, or a store you visited.">
      <span class="tab-label">Product</span>
      <span class="tab-sub">Menu, ingredients, feedback</span>
    </button>
    <button class="contact-tab" role="tab" aria-selected="false" data-topic-value="media" data-topic-intro="Press, media, or interview requests — tell us your outlet and deadline.">
      <span class="tab-label">Media</span>
      <span class="tab-sub">Press &amp; interview requests</span>
    </button>
    <button class="contact-tab" role="tab" aria-selected="false" data-topic-value="collaboration" data-topic-intro="Brand partnerships, events, and collaboration ideas.">
      <span class="tab-label">Collaboration</span>
      <span class="tab-sub">Partnerships &amp; events</span>
    </button>
    <button class="contact-tab" role="tab" aria-selected="false" data-topic-value="franchise" data-topic-intro="Interested in opening a MATCHA TIMES? Tell us about your market.">
      <span class="tab-label">Franchise</span>
      <span class="tab-sub">Open a location</span>
    </button>
  </div>

  <div class="contact-layout">
    <div class="contact-info">
      <h3>Before you write in</h3>
      <p data-topic-intro>Ask about a drink, an ingredient, or a store you visited.</p>
      <hr class="rule">
      <h3>Response time</h3>
      <p>We read every message and aim to reply within a few business days.</p>
    </div>

    <div>
      <form id="contact-form" novalidate>
        <div class="field">
          <label for="topic">Topic</label>
          <select id="topic" name="topic">
            <option value="product">Product</option>
            <option value="media">Media</option>
            <option value="collaboration">Collaboration</option>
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
          <textarea id="message" name="message" required></textarea>
        </div>
        <button class="btn btn-primary" type="submit">Send message</button>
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
    "index.html": ("Home", "Authentic Japanese matcha, poured for everyday life. Explore MATCHA TIMES drinks, snacks, and stores.", home_body),
    "about.html": ("About", "The story behind MATCHA TIMES — authentic Japanese matcha from Hamachaen, made for everyday enjoyment.", about_body),
    "menu.html": ("Menu", "Drinks, ice cream & snacks, and matcha goods from MATCHA TIMES.", menu_body),
    "gallery.html": ("Gallery", "Photos from MATCHA TIMES stores, drinks, and the people behind the counter.", gallery_body),
    "fc.html": ("Franchise", "Partner with MATCHA TIMES and bring authentic Japanese matcha to your city.", fc_body),
    "contacts.html": ("Contact", "Get in touch with MATCHA TIMES about products, media, collaborations, or franchising.", contact_body),
}
