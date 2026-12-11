// ダッシュボードのストーリービューの本文（HTML文字列）。
// STORY_HTML = 「英語の道のり」単体ページ（Drive「英語の道のり.html」）の本文そのもの。デザインは style.css 末尾の #v-story スコープで単体ページのものを再現する。
// STORY_HTML2 = 「世界に視野を広げる」単体ページ（Drive「世界に視野を広げる.html」）の本文そのもの。デザインは #v-horizon スコープ。
// 本文を直すときは単体ページ側を正本として直し、ここへ移すこと。配布用PDFの data URI は Drive のファイルへのリンクに置き換えてある。
const STORY_HTML = `<header class="hero">
  <div class="wrap">
    <div class="hero-kicker">東洋大学京北中学高等学校　国際教育推進部のストーリー</div>
    <h1>高校3年間の<span class="accent">英語の道のり</span></h1>
    <p class="en">Three Years of English — Learning First, One Scale, Wider Choices</p>
    <p class="lead">本校の進路の<strong>主体は、日本の大学</strong>です。国公立大学、難関私立大学、そして東洋大学をはじめとする国内大学への進学が中心で、海外大学はその先の<strong>「上乗せ」の選択肢</strong>です。だからこそ、国内入試で広く活用される<strong>英検を、大切な目標の一つ</strong>に据え、高校1・2年は<strong>ケンブリッジ英語検定</strong>を校内で受けて力を測り、高校3年では必要に応じて<strong>IELTS</strong>を団体申込で受験できる仕組みを用意しました。ケンブリッジの受験料は<strong>全額補助で実質無料</strong>です。土台になるのは、あくまで日々の授業で育てる英語力そのものです。そのうえで英検を目標の一つにし、ケンブリッジで伸びを確かめ、IELTSで海外への扉も開く——それが本校の英語のストーリーです。</p>
    <figure class="hero-img">
      <img src="hero.webp" alt="朝の光の中、リュックを持たない本校の制服姿の高校生3人が、本校の校舎へ続く道を歩くイラスト。校舎は真ん中で折れて中央が奥へ引っ込む「への字」型で、その中央には地面から屋根まで届く細いガラスの帯があり、屋根の上部には校舎全体に続く明るいグレーの帯が走る。右端にエンブレムの塔が立つ。校舎の上には点線が短くふわりと弧を描き、空の世界地図へ向けて消えていく" width="1920" height="1280">
      <figcaption>高1・高2・高3——3つの節目を越えるたびに、英語力は「測れる実績」になっていきます。</figcaption>
    </figure>
    <div class="facts" aria-label="仕組みの要点">
      <div class="fact hl"><div class="num">目標の一つに英検</div><p class="lbl">国内大学入試で<strong>広く活用される</strong>のが英検。日々の学習の目安の一つに置きます。</p></div>
      <div class="fact"><div class="num">高1・高2</div><p class="lbl">ケンブリッジ英語検定を<strong>校内で受験</strong>。世界共通の物差しで伸びを測ります。</p></div>
      <div class="fact"><div class="num">実質0<small>円</small></div><p class="lbl">ケンブリッジの受験料は<strong>全額補助</strong>。学校が立て替え、東京私学財団へ申請する仕組みです。</p></div>
      <div class="fact"><div class="num">高3</div><p class="lbl">IELTSは<strong>団体申込＋約15,000円補助</strong>。海外大学や留学を目指す人の仕上げに使います。</p></div>
    </div>
    <div class="pdf-dl">
      <span class="t">配布用PDF</span>
      <span class="d">印刷して配れるA4版も用意しました。内容をすべて展開し、国内25大学の活用一覧と海外大学リスト、日本の大学の学費との比較まで含めた全35ページです。</span>
      <a class="btn" href="https://drive.google.com/file/d/1RCDCfrTzSqNMBSAhBHhvBnOLmzves1Ez/view" download>PDFをダウンロード（A4・全35ページ）</a>
    </div>
  </div>
</header>

<main class="wrap">

  <!-- story -->
  <section aria-labelledby="story-h">
    <div class="sec-head">
      <div class="no">STORY — 進路の考え方</div>
      <h2 id="story-h">まず国内大学。その土台の上に、海外がある</h2>
      <p>検定の話は、進路の話から始めなければ分かりにくくなります。本校の生徒の進路を、誤解のない順番で整理します。</p>
    </div>
    <div class="story">
      <div class="card main">
        <p><strong>第一に目指すのは、日本の大学です。</strong>国公立大学、難関私立大学、そして附属校として東洋大学への進学——多くの生徒にとっての本命は国内です。進路指導も、学習の中心も、まずここにあります。海外大学は、それに代わるものではなく、<strong>国内進学に向けた力がついた生徒が、年に数名、さらに挑む「上乗せ」</strong>です。</p>
        <p><strong>そこで大切になるのが、国内入試で広く活用される英検です。</strong>日本の大学入試では、英語外部検定のうち英検の活用が広く、出願資格・得点換算・加点・英語試験の免除など、形もさまざまです。しかも英検は、級という分かりやすい目標があるため、日々の勉強のペースメーカーにもなります。「いつまでに、どの級か」を決めることが、受験勉強の計画を立てる助けになります。</p>
        <p>では、ケンブリッジとIELTSは何のためにあるのか。<strong>ケンブリッジは「物差し」、IELTSは「海外への仕上げ」</strong>です。授業で育てた力を、ケンブリッジ英語スケール（CES）とCEFRという世界共通の物差しで測り直すと、自分の力が世界でどの位置かが見えます。その実績は一部の国内入試でも使えますが、役割の中心は「伸びを見えるようにすること」です。そして高3で海外大学や留学に挑む段階になったら、受験機会が多く受け直しが効くIELTSで最終調整をします。</p>
        <p>大切なのは順番です。<strong>海外用の検定だけを追うのではありません。</strong>まずは日々の授業で英語力を積み上げ、その過程で、国内進学にも活かしやすい英検を目標の一つとして活用します。力が育っていれば、海外という選択肢も現実になります。進路が国内に決まっても、努力は無駄になりません。逆に、途中で海外に目が向いても、それまでの積み重ねはそのまま活きます。</p>
      </div>
      <aside class="side" aria-label="進路と検定の兼ね合い">
        <h3>進路と検定の兼ね合い</h3>
        <ul>
          <li><b>主体 ― 国内大学</b>：国公立・難関私立・東洋大学など。多くの生徒の本命</li>
          <li><b>目標の一つ ― 英検</b>：国内入試で広く活用。学習の目安の一つ</li>
          <li><b>物差し ― ケンブリッジ</b>：高1・高2に校内で測る。実質無料、スコアに期限なし</li>
          <li><b>上乗せ ― 海外大学</b>：力がついた先で挑む選択肢。高3はIELTSで仕上げる</li>
          <li><b>支える仕組み</b>：校内受験・団体申込・受験料補助で機会を逃さない</li>
        </ul>
      </aside>
    </div>

    <div class="card" style="margin-top:14px;padding:24px 26px" aria-label="3つの検定の積み上げ図">
      <h3 style="font-size:1.05rem;margin-bottom:6px">3つの検定は、競い合うものではなく積み重なるものです</h3>
      <p style="color:var(--ink2);font-size:.93rem;margin-bottom:16px">いちばん下が日々の学び、その上に検定の活用が積み重なります。学びがしっかりしているほど、上の選択肢は広がります。</p>
      <div style="display:grid;gap:10px">
        <div style="background:var(--amber-soft);border-radius:12px;padding:14px 18px"><strong>上乗せ ― IELTS（高3）</strong><span style="color:var(--ink2)"> ／ 海外大学出願・進学後の留学のための仕上げ。必要な人が、必要な時期に使う。</span></div>
        <div style="background:var(--teal-soft);border-radius:12px;padding:14px 18px"><strong>物差し ― ケンブリッジ英語検定（高1・高2）</strong><span style="color:var(--ink2)"> ／ 授業で育てた力を世界共通のスケールで測り、伸びを確認する。校内受験・実質無料。</span></div>
        <div style="background:var(--navy-deep);color:#eaf1f7;border-radius:12px;padding:16px 18px"><strong style="color:#f2b95e">土台 ― 日々の授業（3年間を通して）</strong><span style="color:#c9d8e5"> ／ すべての検定に共通する学びそのもの。語彙・文法・4技能を積み上げ、その過程で英検の級も目標の一つにします。</span></div>
      </div>
    </div>

    <div class="card" style="margin-top:14px;padding:24px 26px" aria-label="なぜ英検を勧めるのか">
      <h3 style="font-size:1.05rem;margin-bottom:6px">なぜ、大学入試に向けて英検を勧めるのか</h3>
      <p style="color:var(--ink2);font-size:.93rem;margin-bottom:16px">通常の大学入試の英語は、当日一回の試験で決まる側面が大きく、その日の出来に左右されるリスクがあります。英検には、それとは違う有利さと、学習の目標としての使いやすさがあります。</p>
      <div style="display:grid;gap:10px">
        <div style="background:var(--surface2);border-radius:12px;padding:14px 18px"><strong>1. 何度も挑戦でき、一度受かればよい</strong><span style="color:var(--ink2)"> ／ 英検は年に数回実施され、高校1年から数えれば挑戦の機会はかなりの数になります。一度合格すれば、その級は入試で活用できます。当日一発勝負ではなく、挑戦の中で一度届けばよい——これが大きな有利さです。</span></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 18px"><strong>2. 級ごとにステップアップできる</strong><span style="color:var(--ink2)"> ／ レベルが分かれているため、今の力に合った級から始めて一段ずつ上げていけます。学習の段階に合った目標を置きやすい検定です。</span></div>
        <div style="background:var(--surface2);border-radius:12px;padding:14px 18px"><strong>3. 四技能が測られる</strong><span style="color:var(--ink2)"> ／ リーディングとリスニングだけでなく、ライティングとスピーキングも評価されます。大学受験のためだけに勉強しても「実際に英語が使える」と言い切るのは難しい面がありますが、英検で準1級・1級を取っていれば、少なくとも四技能が測られた実績として、コミュニケーションの場で英語力を発揮できる裏付けの一つになり得ます。その意味で、総合的な英語力を伸ばす目標として、受験勉強だけでは得にくい良さがあります。</span></div>
      </div>
      <p style="color:var(--ink2);font-size:.93rem;margin-top:16px">ただし、留保もあります。<strong style="color:var(--ink)">実際に社会の中で英語を使える力を測るという点では、試験の作りの面でケンブリッジ英語検定やIELTSの方が優れている面は否めません。</strong>だから本校は英検だけに閉じず、ケンブリッジで世界共通の物差しでも測る組み合わせにしています。英検を勧めるのは「英検がすべて」という意味ではなく、入試での有利さと、学習目標としての使いやすさからです。</p>
    </div>
  </section>

  <!-- why early -->
  <section aria-labelledby="early-h">
    <div class="sec-head">
      <div class="no">WHY NOW</div>
      <h2 id="early-h">なぜ、入学直後から始めるのか</h2>
    </div>
    <div class="story">
      <div class="card main">
        <p>英検の受験機会は、入試当日の一発勝負に比べれば何度もあります。ただ、無限ではありません。<strong>始めるのが遅れるほど、残りの挑戦回数そのものが減ってしまいます</strong>。高校から入学した生徒は英検に馴染みが薄く、呼びかけに応じるのが遅れがちで、気づいたときには高い級に届く時間が足りない——そういうことが起きてきました。中学から入学した生徒の多くが中学卒業までに準2級以上を取り、高校でもその先を目指すのと比べると、差は「能力」よりも「始めた時期」から生まれます。</p>
        <p>だから本校では、検定を「受けたくなったときに自分で探して申し込むもの」にはしませんでした。<strong>学校の仕組みの中に受験の機会を組み込み</strong>、入学直後から全員が同じリズムで前に進めるようにしています。最初の一歩は、実質無料で校内で受けられるケンブリッジと、目標級を決める英検から。早く測り、早く目標を決めるほど、伸ばす時間は長くなります。</p>
      </div>
      <aside class="side" aria-label="入学直後にやること">
        <h3>入学直後にやること</h3>
        <ul>
          <li><b>英検の目標級を決める</b> ― 学年ごとの目標を先に置く</li>
          <li><b>機会を逃さない</b> ― 学校の案内に沿って受験のリズムを作る</li>
          <li><b>現在地を知る</b> ― ケンブリッジ（校内・実質無料）で力を測る</li>
          <li><b>進路は後から広げる</b> ― 国内が主体、海外は力が育ってからの上乗せ</li>
        </ul>
      </aside>
    </div>
  </section>

  <!-- roadmap -->
  <section aria-labelledby="road-h">
    <div class="sec-head">
      <div class="no">ROADMAP</div>
      <h2 id="road-h">3年間のロードマップ</h2>
      <p>検定への取り組みは、3年間を通して日々の授業と並行して進めます。各学年で「英検の目標」と「その力を測る物差し＝ケンブリッジ英語検定」をセットで示します。なお、このロードマップで「校内受験」「実質無料」「スコアで測る」とあるのはケンブリッジ英語検定のこと、「目標級」とあるのは英検のことです。学年を選ぶと、その年の目標と取り組みが表示されます。</p>
    </div>
    <div class="tabs" role="tablist" aria-label="学年を選ぶ">
      <button class="tab" role="tab" id="tab-1" aria-controls="panel-1" aria-selected="true" data-year="1"><span class="yr">Year 1</span>高校1年</button>
      <button class="tab" role="tab" id="tab-2" aria-controls="panel-2" aria-selected="false" data-year="2"><span class="yr">Year 2</span>高校2年</button>
      <button class="tab" role="tab" id="tab-3" aria-controls="panel-3" aria-selected="false" data-year="3"><span class="yr">Year 3</span>高校3年</button>
    </div>

    <div class="card panel active" role="tabpanel" id="panel-1" aria-labelledby="tab-1">
      <div class="panel-inner">
        <div class="left">
          <div class="stage">STEP 1 — ケンブリッジで現在地を知り、英検の目標を決める</div>
          <h3>高校1年：ケンブリッジで「測る」、英検で「目指す」</h3>
          <span class="exam">ケンブリッジ英語検定（校内受験）＝ 力を「測る」物差し ／ 英検 ＝ 学習の「目標」</span>
          <p>入学後最初の一年は、2つの検定を役割を分けて使います。まず「測る」のは<strong>ケンブリッジ英語検定</strong>です。ケンブリッジ英語検定は学校の中で受験できるので、初めての国際的な検定でも無理なく挑戦でき、今の英語力が世界共通の物差しでどの位置にあるかが分かります。次に「目指す」のは<strong>英検</strong>です。その結果をもとに英検の目標級を決め、日々の学習で力を伸ばしていきます。ケンブリッジで現在地を知り、英検を目標に進む——それが高1の進み方です。</p>
          <div class="target">
            <div class="t-lbl">この年の目安</div>
            <div class="t-val">英検 準2級〜2級 ／ ケンブリッジは A2とB1の間 ― CES 140前後が目安</div>
            <p class="t-note">入学時の現在地はA2です。高1の受験時には、A2を越えてB1に近づく位置（A2とB1の間）まで進むのが目安で、B1に届く生徒も出てきます。英検2級（CEFR B1目安）は、その先に見える目標です。</p>
          </div>
        </div>
        <div class="right">
          <ul>
            <li><b>ケンブリッジ英語検定は校内受験です</b> ― 会場は学校。遠くの試験会場へ行く負担がないので、初めての検定でも最初の一歩が軽く、普段の力を測れます。</li>
            <li><b>ケンブリッジ英語検定の受験料は実質無料です</b> ― 学校がケンブリッジの受験料を立て替え、東京私学財団へ補助を申請する全額補助の仕組みです（英検の受験料とは別の仕組みです）。</li>
            <li><b>英検は、ケンブリッジと並行して進める「目標」です</b> ― ケンブリッジが力を測る「物差し」、英検が日々の学習で目指す「目標級」。この役割分担で、学習のリズムを作ります。</li>
            <li><b>ケンブリッジ英語検定の結果は「点数（スコア）」で返ってきます</b> ― 合否だけでなくスコアで示されるため、次に何を伸ばせばよいかが具体的に分かります。</li>
            <li><b>ケンブリッジで測った高1のスコアが、高2・高3の伸びの基準になります</b> ― 早く測るほど、伸びを実感できる期間が長くなります。</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="card panel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>
      <div class="panel-inner">
        <div class="left">
          <div class="stage">STEP 2 — 英検で一段上へ、ケンブリッジで伸びを確認</div>
          <h3>高校2年：入試に効く水準へ</h3>
          <span class="exam">ケンブリッジ英語検定（校内受験）＝ 力を「測る」物差し ／ 英検 ＝ 学習の「目標」</span>
          <p>高2は、国内入試で評価される水準に届かせる大切な年です。英検では2級の定着から準1級への挑戦へ。あわせてケンブリッジ英語検定を同じ物差しで受け直すことで、高1からの伸びが数字ではっきり見えます。「検定のための勉強」が、そのまま受験勉強になっていきます。</p>
          <div class="target">
            <div class="t-lbl">この年の目安</div>
            <div class="t-val">英検 2級〜準1級に挑戦 ／ ケンブリッジ B1 Preliminary ― CES 140〜159（CEFR B1）</div>
            <p class="t-note">高2の到達の目安はB1です。英検2級（CEFR B1目安）を固めることが中心で、準1級（B2目安）への挑戦も始まりますが、目安自体はB1に置きます。高3で目指す海外大学の入口も、IELTS 6.0〜6.5にあたるB2の出口付近です。</p>
          </div>
        </div>
        <div class="right">
          <ul>
            <li><b>ケンブリッジで測る「伸び」が見えるのが、続ける力になる</b> ― 同じスケールで測るからこそ、努力の成果を自分で確認できます。</li>
            <li><b>高2のケンブリッジ受験も実質無料</b> ― 全額補助の仕組みは高1と同じです。費用を理由に機会を逃すことがありません。</li>
            <li><b>国内入試に効き始める</b> ― 英検2級（B1相当）以上の実績は、大学によって出願資格や得点換算の対象になります。高3で慌てないための準備は高2までが勝負です。</li>
            <li><b>ケンブリッジのスコアに有効期限がない</b> ― ケンブリッジのスコアは期限なく使えるため、高2までの実績が高3の出願でも無駄になりません。</li>
            <li><b>進路を具体的に考える年</b> ― スコアを手に、国内進学か海外か、選択肢を現実的に比べられます。</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="card panel" role="tabpanel" id="panel-3" aria-labelledby="tab-3" hidden>
      <div class="panel-inner">
        <div class="left">
          <div class="stage">STEP 3 — 国内入試に使い、海外に挑む人はIELTSで仕上げる</div>
          <h3>高校3年：積み上げを「出願の力」に変える</h3>
          <span class="exam">英検（国内入試）＋ IELTS（学校の団体申込・海外／留学用）</span>
          <p>高3の中心は、高2までに作った英検の級・スコアを国内大学の出願に活かすことです。出願資格や得点換算に使える形で提出できるよう、志望校ごとの要件を確認しながら進めます。そのうえで海外大学や留学に挑む人は、受験機会が多く結果が早く出るIELTSで仕上げます。本校では団体申込の窓口を用意し、受験料のうち約15,000円分を学校が補助します。</p>
          <div class="target">
            <div class="t-lbl">この年の目安</div>
            <div class="t-val">英検 2級以上を出願に活用 ／ 海外挑戦者は IELTS 6.0〜6.5</div>
            <p class="t-note">IELTS 6.0〜6.5は、ケンブリッジ英語スケールでは160台〜170台で、CEFRではB2の帯の中にあります。6.5でもC1（CES 180〜）には届かず、B2の出口付近が海外大学の入口です。カナダやオーストラリアなどの有力大学で最低ラインとされることが多い水準ですが、これは上乗せの目標で、全員の本命はあくまで国内進学です。高1・高2の積み上げが、どちらの出口にも効きます。</p>
          </div>
        </div>
        <div class="right">
          <ul>
            <li><b>まず国内入試で使う</b> ― 英検の級・スコアを、志望校の出願資格・得点換算・加点に合わせて提出します。ここが全員の中心です。</li>
            <li><b>団体申込で、手続きの負担を軽く</b> ― IELTSの申込は学校経由。受験そのものに集中できます。</li>
            <li><b>約15,000円の補助</b> ― 高3のIELTS受験には学校の補助があり、海外への挑戦がしやすくなっています。</li>
            <li><b>受け直しが効く</b> ― IELTSは受験日が多く、目標スコアまで再挑戦しやすい試験です。出願スケジュールに合わせて動けます。</li>
            <li><b>ケンブリッジの実績も併用できる</b> ― ケンブリッジを受け付ける大学には、高2までのスコアもそのまま提出できます。</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="card scale-card" style="margin-top:14px">
      <h3 style="font-size:1.05rem">物差し：ケンブリッジ英語スケール（CES）とCEFR</h3>
      <div class="scale-track" id="scaleTrack" aria-label="ケンブリッジ英語スケールのレベル帯">
        <div class="seg" data-level="A2"><div class="cefr">A2</div><div class="ces">CES 120〜139</div><div class="exam-name">A2 Key</div></div>
        <div class="seg" data-level="B1"><div class="cefr">B1</div><div class="ces">CES 140〜159</div><div class="exam-name">B1 Preliminary</div></div>
        <div class="seg" data-level="B2"><div class="cefr">B2</div><div class="ces">CES 160〜179</div><div class="exam-name">B2 First</div></div>
        <div class="seg" data-level="C1"><div class="cefr">C1</div><div class="ces">CES 180〜199</div><div class="exam-name">C1 Advanced</div></div>
        <div class="seg" data-level="C2"><div class="cefr">C2</div><div class="ces">CES 200〜</div><div class="exam-name">C2 Proficiency</div></div>
      </div>
      <div class="scale-marks"><span style="left:10%" data-line="1">入学時の現在地</span><span style="left:20%" data-line="2">高1</span><span style="left:30%" data-line="1">高2</span><span style="left:57%" data-line="2">高3・海外大学の入口（B2の出口付近）</span></div>
      <p class="scale-note">帯の下の印は、各学年の時点で到達するおおよその位置を示します。入学時はA2、高1の受験時はA2とB1の間、高2はB1が目安です。そして高3で海外大学の入口となるIELTS 6.0〜6.5は、C1には届かず、B2の出口付近にあたります。英検・ケンブリッジ・IELTSは、CEFRという物差しでつながっています。英検準2級はCEFR A2、2級はB1、準1級はB2が目安とされ、ケンブリッジとIELTSも同じCEFRに換算できます。検定が違っても「自分の力は今ここ」という現在地は一つです。3年間ずっと同じ物差しで測るから、成長と「あとどれくらいで目標に届くか」がいつも見えています。</p>
      <div class="scale-legend">
        <span class="chip">英検 準2級 ＝ <b>CEFR A2目安</b></span>
        <span class="chip">英検 2級 ＝ <b>CEFR B1目安</b></span>
        <span class="chip">英検 準1級 ＝ <b>CEFR B2目安</b></span>
        <span class="chip">IELTS 6.5 ＝ <b>CES 176（B2上位）</b></span>
        <span class="chip">IELTS 7.0 ＝ <b>CES 185（C1）</b></span>
      </div>
    </div>
  </section>

  <!-- compare -->
  <section aria-labelledby="cmp-h">
    <div class="sec-head">
      <div class="no">THREE EXAMS</div>
      <h2 id="cmp-h">3つの検定、それぞれの役割</h2>
      <p>「どれか一つ」ではありません。進路の主体に合わせて、役割を分けた三段構えです。英検を目標の一つに、ケンブリッジで力を測り、海外に挑む人はIELTS——役割の違いを踏まえた使い分けが、本校の考え方です。</p>
    </div>
    <div class="card table-wrap">
      <table>
        <thead>
          <tr><th scope="col"><span class="sub">比較項目</span></th><th scope="col">英検<span class="sub">3年間 ― 目標の一つ</span></th><th scope="col">ケンブリッジ英語検定<span class="sub">高1・高2 ― 物差し</span></th><th scope="col">IELTS<span class="sub">高3 ― 海外への仕上げ</span></th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">役割</th><td><b>学習の目標を作り、国内入試で使う</b>。級がそのまま進捗の目印になる</td><td>同じ物差しで<b>英語力の伸びを測り、実績を作る</b></td><td>海外大学などの<b>出願要件を満たすスコアを取る</b></td></tr>
          <tr><th scope="row">進路での効き方</th><td><b>国内大学で広く活用</b>。出願資格・得点換算・加点・免除の対象になりやすい</td><td>受け付ける国内大学では活用可。ただし中心は「力を測る」役割</td><td>国内での活用は限定的。真価は海外大学出願と留学</td></tr>
          <tr><th scope="row">本校での受験</th><td>学校の案内に沿って受験。目標級を学年ごとに設定します</td><td><b>校内受験</b>ができます（高1・高2）</td><td><b>学校の団体申込</b>で受験できます（高3）</td></tr>
          <tr><th scope="row">費用の支援</th><td>通常の受験料がかかります</td><td><b>全額補助で実質無料</b>（学校が立て替え、東京私学財団へ申請）</td><td>受験料のうち<b>約15,000円を学校が補助</b></td></tr>
          <tr><th scope="row">受験機会・期限</th><td>年に数回実施され、高1から数えれば機会は多い。<b>一度合格すれば入試に活用できる</b>。ただし回数には限りがあるため、早めの計画が大切です</td><td>国内の実施は限られ結果まで数週間。ただし<b>スコアに有効期限がありません</b></td><td>受験日が多く結果も早い。<b>受け直しが効く</b>反面、スコアは一般に2年が目安</td></tr>
        </tbody>
      </table>
    </div>
    <div class="verdict">
      <div class="big">目標の一つに英検。測るのはケンブリッジ、海外はIELTS。</div>
      <p>国内進学が主体だから、役割を取り違えないことが大事です。日々の授業で力を育て、英検を目標の一つとして活用しながら、ケンブリッジでその伸びを世界共通の物差しで確かめる。力がついた人は、高3でIELTSを使って海外という上乗せにも挑めます。検定はどれも、授業での積み重ねの上に成り立っています。</p>
    </div>
  </section>

  <!-- exits -->
  <section aria-labelledby="exit-h">
    <div class="sec-head">
      <div class="no">EXITS — 主体と上乗せ</div>
      <h2 id="exit-h">出口は国内が中心。海外は、その先にある</h2>
      <p>3年間で作った力は、一つの進路のためだけのものではありません。ただし順番ははっきりしています。まず国内進学を実現し、その先に留学と海外大学がある——この並びで考えてください。</p>
    </div>
    <div class="exits">
      <article class="card exit">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg></div>
        <h3>【主体】国内大学の入試に</h3>
        <p>国公立大学・難関私立大学など、多くの生徒の本命です。ここで広く活用されるのが英検です。多くの大学が英検の級・スコアを出願資格や得点換算、加点などに利用しています。高1から目標級を決めて積み上げる理由は、まさにここにあります。ケンブリッジの実績が使える大学では、そちらも合わせて提出できます。</p>
        <span class="tag">出口 1（主体）― 国内入試・英検が中心</span>
      </article>
      <article class="card exit">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3z"/></svg></div>
        <h3>進学後の留学に</h3>
        <p>東洋大学をはじめ日本の大学に進んでから留学を目指す場合も、求められるのは同じ英語力のスコアです。高校時代にCEFRで自分の位置を知っていることが、大学での挑戦の出発点になります。国内進学と留学は、対立するものではありません。</p>
        <span class="tag">出口 2 ― 国内進学の先の留学</span>
      </article>
      <article class="card exit">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div>
        <h3>【上乗せ】海外大学への出願に</h3>
        <p>海外大学には偏差値の序列がなく、英語スコアが世界共通の物差しです。ただしこれは、力がついた生徒がさらに挑む選択肢です。高3のIELTSを中心に、ケンブリッジを受け付ける大学にはそのスコアも提出できます。授業や検定への取り組みで培った力が、ここでも活きます。</p>
        <span class="tag">出口 3（上乗せ）― 海外大学進学</span>
      </article>
    </div>
  </section>

  <!-- domestic universities -->
  <section aria-labelledby="dom-h">
    <div class="sec-head">
      <div class="no">DOMESTIC LIST — 国内大学での活用（対象25大学）</div>
      <h2 id="dom-h">英検・ケンブリッジは、どの国内大学でどう効くのか</h2>
      <p>生徒・保護者の関心が高い25大学（東京大学・京都大学、旧帝大、主要国公立、東京科学大学、早慶上理、GMARCH、東洋大学）について、英検とケンブリッジ英語検定の活用を1校ずつ確認しました。数値はすべて代表例で、学部・学科・入試方式で異なります。</p>
    </div>
    <div class="update-box" role="note">
      <b>調査日：2026年10月30日。</b>対象は2026年度入試と、公表済みの2027年度情報です。出典は各大学の公式募集要項・公式FAQ・公式発表を最優先し、河合塾・旺文社パスナビで裏付けました。確認できなかった項目は推測で埋めず「未確認」と明記しています。<b>入試制度は年度ごとに変わるため、本校では入試年度ごとに最新要項で再確認し、この一覧を定期的に更新します。</b>出願の際は、必ず志望大学の最新の募集要項でご確認ください。
    </div>
    <div class="stat-row">
      <div class="stat"><div class="n">私立11校すべて</div><p>早慶上理・GMARCH・東洋の11校は、全校に一般選抜での活用方式があります。得点換算・みなし満点・加点が中心です。</p></div>
      <div class="stat"><div class="n">国公立は14校中3校</div><p>一般選抜で外部検定が効く国公立は、千葉大学（加点）・九州大学共創学部（みなし）・東京都立大学の一部学部学科（換算）のみ。他は総合型・学校推薦型での出願要件や書類の参考が中心で、東京科学大学のように学士課程で活用自体がない大学もあります。</p></div>
      <div class="stat"><div class="n">ケンブリッジ可は17校</div><p>25校中17校でケンブリッジが使えます（うち一般選抜で使えるのは10校前後）。使えないことが明確なのは7校（京都・一橋・横浜国立・慶應・青山学院・東洋・東京科学）、名古屋は未確認です。</p></div>
    </div>
    <div class="grade-row" aria-label="英検の級ごとに使える大学の目安">
      <div class="grade"><b>英検 準2級（CSE1728／CEFR A2）</b><span class="big">5校程度</span> 上智・青山学院（国際政治経済）・学習院（理・物理）・東京都立大・立教など。使えても加点は最小か出願資格のみで、多くの大学では対象外です。</div>
      <div class="grade"><b>英検 2級（CSE1980／CEFR B1）</b><span class="big">20校前後</span> 参考提出のみの大学を含めた目安で、換算・加点・出願資格など実利があるものに限っても15校前後。私立では換算80点・80％（東洋・明治）や出願資格（法政・理科大・中央・学習院）につながる転換点です。</div>
      <div class="grade"><b>英検 準1級（CSE2304／CEFR B2）</b><span class="big">22校前後</span> みなし満点・満点換算・最大加点帯に入る大学が最多。東京外国語大学の推薦要件や九州大学共創学部のみなしもここで開きます。例外は一橋大学で、学校推薦型の資格カテゴリー(A)には1級が必要です。</div>
    </div>
    <div class="card table-wrap" style="margin-bottom:6px">
      <table class="cef-table">
        <thead><tr><th scope="col">CEFR</th><th scope="col">英検CSE（4技能総合）</th><th scope="col">英検の合格級の目安</th><th scope="col">ケンブリッジ Scale</th><th scope="col">ケンブリッジの試験名</th></tr></thead>
        <tbody>
          <tr><td><b>A2</b></td><td>1700–1949</td><td>準2級合格＝1728</td><td>120–139</td><td>A2 Key</td></tr>
          <tr><td><b>B1</b></td><td>1950–2299</td><td>2級合格＝1980</td><td>140–159</td><td>B1 Preliminary</td></tr>
          <tr><td><b>B2</b></td><td>2300–2599</td><td>準1級合格＝2304</td><td>160–179</td><td>B2 First</td></tr>
          <tr><td><b>C1</b></td><td>2600–3299</td><td>1級合格＝2630</td><td>180–199</td><td>C1 Advanced</td></tr>
          <tr><td><b>C2</b></td><td>英検では判定なし</td><td>—</td><td>200–230</td><td>C2 Proficiency</td></tr>
        </tbody>
      </table>
    </div>
    <p style="font-size:.85rem;color:var(--ink2);margin-bottom:4px">出典：<a href="https://www.eiken.or.jp/cse/">日本英語検定協会「英検CSEスコアとは」</a>／<a href="https://www.cambridgeenglish.org/jp/exams-and-tests/cambridge-english-scale/">Cambridge「Cambridge English Scale」</a>。大切な区別：多くの大学は「級の合格」ではなく<strong>CSE／Scaleの数値とCEFR帯</strong>で線引きします。準1級を受験してCSE2300以上なら不合格でもB2扱いになる大学（上智・都立大・中央・東洋など）がある一方、<strong>合格そのもの</strong>を求める大学（法政・明治の学部別・大阪大学経済の総合型など）もあります。</p>

    <div class="filters" role="group" aria-label="大学一覧の絞り込み">
      <button class="fbtn" data-filter="all" aria-pressed="true">すべて（25校）</button>
      <button class="fbtn" data-filter="national" aria-pressed="false">国公立（14校）</button>
      <button class="fbtn" data-filter="private" aria-pressed="false">私立（11校）</button>
      <button class="fbtn" data-filter="cam-yes" aria-pressed="false">ケンブリッジが使える</button>
      <button class="fbtn" data-filter="cam-no" aria-pressed="false">ケンブリッジ不可・未確認</button>
    </div>

    <h3 class="uni-group" data-group="national">国公立大学（14校）― 一般選抜は限られ、総合型・推薦型が中心</h3>
    <div class="uni-grid" id="uniGridNational">
      <article class="uni" data-kind="national" data-cam="yes"><h4>東京大学</h4><div class="tags"><span class="badge rec">学校推薦型</span><span class="badge cam-yes">ケンブリッジ：証明資料として提出可</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。学校推薦型で語学力証明書（TOEFL・英検・IELTS等）として提出可。級・スコアの指定はなく、合否判定の参考資料です。2級でも準1級でも、推薦の活動証明の一つという位置づけです。</dd><dt>ケンブリッジ</dt><dd>一般選抜では活用なし。推薦では公式Q&amp;Aが「能力を客観的に判断できれば他の検定でも可」としており、証明資料として提出できます（指定なし）。</dd></dl><p class="src">出典：<a href="https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_32.html">東京大学公式Q&amp;A</a></p></article>
      <article class="uni" data-kind="national" data-cam="no"><h4>京都大学</h4><div class="tags"><span class="badge rec">特色入試（総合・推薦）</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし（公式FAQが明言）。特色入試の一部学部で出願要件：法・経済（文系型）・薬は級指定なしで合格証明書の提出可、農・資源生物科学は2級以上、農・食品生物科学は準1級以上。学部により2級で門が開く場合と準1級が必須の場合があります。</dd><dt>ケンブリッジ</dt><dd>活用なし。特色入試の対象試験はTOEFL・IELTS・TOEIC・英検等で、ケンブリッジは含まれません。</dd></dl><p class="src">出典：<a href="https://www.kuac.kyoto-u.ac.jp/navi_grad/faq/">京都大学公式FAQ</a>／<a href="https://www.kyoto-u.ac.jp/sites/default/files/inline-files/tokushokubosyuyokoR8_all_0709update-cbfb8d5960b92423a7445f96285ead5f.pdf">令和8年度特色入試要項</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>北海道大学</h4><div class="tags"><span class="badge rec">総合型（フロンティア入試）</span><span class="badge cam-yes">ケンブリッジ：B1帯で要件になり得る</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。フロンティア入試では一部学科で2級以上が出願要件（理・地球惑星、工系の一部等）。理・物理TypeⅡはCEFR B1以上（CSE1950以上が目安）。2級で一部の総合型に出願可能になります。</dd><dt>ケンブリッジ</dt><dd>理・物理TypeⅡ（総合型）でCEFR B1以上が出願要件の一つです（B1＝Scale 140–159帯。大学はCEFRで規定）。他学部での明記はありません。</dd></dl><p class="src">出典：<a href="https://www.hokudai.ac.jp/admission/AO_admissionR08.pdf">北海道大学公式フロンティア入試要項（R8）</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>東北大学</h4><div class="tags"><span class="badge rec">総合型（AO入試）</span><span class="badge cam-yes">ケンブリッジ：一部で出願要件</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。AO入試Ⅱ期・Ⅲ期では英検等の成績証明書を任意提出でき、書類審査の参考になります（級・スコア指定なし）。級を問わず「あれば出す」位置づけです。工グローバル入試Ⅰ期における英検側の代替基準値は未確認です。</dd><dt>ケンブリッジ</dt><dd>工（機械知能・航空−国際機械工学）グローバル入試Ⅰ期（総合型）でFCE（B2 First）が出願要件の一つです（河合塾一覧）。一般・AOでの換算・加点はありません。</dd></dl><p class="src">出典：<a href="https://admissions.tohoku.ac.jp/ja/adcms/wp-content/uploads/2025/12/r8ao2.pdf">東北大学公式AO要項</a>／<a href="https://www.kawai-juku.ac.jp/cambridge-english/pdf/2026suisen_20260220_2.pdf">河合塾・推薦総合ケンブリッジ一覧</a></p></article>
      <article class="uni" data-kind="national" data-cam="unk"><h4>名古屋大学</h4><div class="tags"><span class="badge rec">学校推薦型・総合型</span><span class="badge cam-unk">ケンブリッジ：未確認</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。推薦・総合では、英語力を示す各種試験のスコア（TOEFL・IELTS・TOEIC・英検・GTEC等）として任意提出でき、面接等の参考資料になります（級・スコア指定なし）。</dd><dt>ケンブリッジ</dt><dd>要項の例示・河合塾のケンブリッジ活用一覧のいずれにも掲載を確認できず、<b>活用未確認</b>です（「活用なし」とは断定しません）。</dd></dl><p class="src">出典：<a href="https://www.nagoya-u.ac.jp/admissions/exam/upload/R8_application_guide_sui_1.pdf">名古屋大学公式学校推薦型要項</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>大阪大学</h4><div class="tags"><span class="badge rec">総合型</span><span class="badge cam-yes">ケンブリッジ：一部で書類評価</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。総合型では経済学部で2級以上の合格証明が出願要件の一つ（英検・TOEFL・IELTSから選択）。外国語学部も英検等の証明提出が必須です。人間科学等では成績証明を書類として提出できます（参考）。2級で経済の総合型の出願資格が得られます。</dd><dt>ケンブリッジ</dt><dd>総合型・人間科学で合格証明書を提出書類とし評価に含みます。ただし求めるScaleの数値は<b>未確認</b>です。経済の出願要件の対象試験には含まれません。</dd></dl><p class="src">出典：<a href="https://www.nyusi.icho.osaka-u.ac.jp/up/pdf/R8sougougakusui_bosyuyoukou.pdf">大阪大学公式総合型・学校推薦型要項（R8）</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>九州大学（共創学部）</h4><div class="tags"><span class="badge gen">一般選抜（共創のみ）</span><span class="badge cam-yes">ケンブリッジ：Scale 160以上</span></div><dl><dt>英検</dt><dd>一般選抜は共創学部のみ：準1級以上取得で、共通テスト「英語」のみなし得点200点と実得点の平均を共テ英語の得点とみなします（推薦でも同制度）。他学部は活用なし。2級では不可で、準1級で初めて効く代表例です。</dd><dt>ケンブリッジ</dt><dd>共創学部のみ：Scale 160以上（B2 First水準、リンガスキル除く）で英検準1級と同扱いです。</dd></dl><p class="src">出典：<a href="https://www.kyushu-u.ac.jp/contents_file/contents_files/loader/0/Admission/339/file/7dc7283e9aca48140845da4822727071f8c14e80/default/R8kyoso_yokoku20241119.pdf">九州大学公式・共創学部選抜方法変更</a></p></article>
      <article class="uni" data-kind="national" data-cam="no"><h4>一橋大学</h4><div class="tags"><span class="badge rec">学校推薦型</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。学校推薦型では出願資格のカテゴリー(A)として英検1級が使えます（TOEFL iBT 93・IELTS 6.5と同列。他のカテゴリー(B)～(G)でも出願可）。準1級では(A)を満たせず、対象校で最も高い英検基準の一つです。</dd><dt>ケンブリッジ</dt><dd>活用なし。推薦(A)の対象は英検・TOEFL・IELTSのみです。</dd></dl><p class="src">出典：<a href="https://juken.hit-u.ac.jp/admission/info/guidelines/files/R8suisen_youkou.pdf">一橋大学公式・学校推薦型要項（R8）</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>東京外国語大学</h4><div class="tags"><span class="badge rec">学校推薦型（全学部）</span><span class="badge cam-yes">ケンブリッジ：Scale 160以上</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。学校推薦型（全学部）ではCEFR B2以上が推薦要件で選考にも利用されます。英検ではB2＝CSE2300以上（準1級合格水準）。2級（B1）では要件を満たさず、準1級水準が必須です。</dd><dt>ケンブリッジ</dt><dd>推薦で同じくCEFR B2以上が要件です（Scale 160以上、B2 First水準）。</dd></dl><p class="src">出典：<a href="https://www.tufs.ac.jp/documents/admission/exam/2026_yoko.pdf">東京外国語大学公式・入学者選抜要項</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>筑波大学</h4><div class="tags"><span class="badge rec">学校推薦型</span><span class="badge cam-yes">ケンブリッジ：CEFRで反映</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし（公式Q&amp;Aが明言）。学校推薦型では必須ではありませんが、指定スコアがあれば総合評価に反映されます。多くはCEFR B1以上（CSE1950）、社会・国際−国際総合はB2以上（CSE2300）、医−医はC1以上（CSE2600）。2級水準（B1）で多くの学群で評価対象になり、準1級水準で国際総合まで届きます。</dd><dt>ケンブリッジ</dt><dd>推薦で同じCEFR基準で反映されます（B1＝140、B2＝160、C1＝180）。</dd></dl><p class="src">出典：<a href="https://ac.tsukuba.ac.jp/consultation/faq/">筑波大学公式Q&amp;A</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>千葉大学</h4><div class="tags"><span class="badge gen">一般選抜（前期）・加点</span><span class="badge cam-yes">ケンブリッジ：同じ加点枠</span></div><dl><dt>英検</dt><dd>一般選抜（前期）で任意提出により個別試験「外国語」に加点（満点が上限）。代表例：CSE2300以上（1級・準1級を受験）で国際教養40点／パターンⅡ学部（教育英語・工一部・園芸・看護）30点／その他10点、CSE2180以上（準1級・2級を受験）で30／20／5点。2級受験でもCSE2180を取れば加点され、準1級水準で最大帯になります。国際教養（パターンⅠ）の最上位帯（満点換算帯）の有無は未確認です。</dd><dt>ケンブリッジ</dt><dd>一般選抜で同じ加点枠：Scale 160以上で上位加点、153以上で下位加点（リンガスキルは利用不可）。</dd></dl><p class="src">出典：<a href="https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf">千葉大学公式・一般選抜要項（R8）</a></p></article>
      <article class="uni" data-kind="national" data-cam="no"><h4>東京科学大学</h4><div class="tags"><span class="badge rec">学士課程・一般／総合型とも活用なし</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>学士課程では、一般選抜・総合型選抜とも<strong>活用なし</strong>。英語は共通テストと大学独自の英語試験で評価されます。2級でも準1級でも、入試では効きません。理系志望の生徒にとっては「ここは検定が効かない大学」という情報として、そのまま受け止めてください。</dd><dt>ケンブリッジ</dt><dd>活用なし。対象試験には含まれません。</dd></dl><p class="src">出典：東京科学大学公式ページ・旺文社パスナビで確認（英検・ケンブリッジ大学入試活用シート掲載内容）</p></article>
      <article class="uni" data-kind="national" data-cam="no"><h4>横浜国立大学</h4><div class="tags"><span class="badge rec">総合型（経済）</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>一般選抜では活用なし。総合型・経済（一般プログラム）では、外部英語試験のいずれかを受験し成績証明書を提出できることが出願要件です（級・スコア指定なし。志願者が募集人員の2倍超の場合はスコアにより選抜）。級は問われませんが「持っていること」自体が出願条件です。</dd><dt>ケンブリッジ</dt><dd>活用なし。経済・総合型の対象試験は英検・TOEFL・TOEIC L&amp;R・IELTS・GTECのみです。</dd></dl><p class="src">出典：<a href="https://www.ynu.ac.jp/exam/faculty/essential/pdf/2026_zai_sougou.pdf">横浜国立大学公式・経済学部総合型要項（2026）</a></p></article>
      <article class="uni" data-kind="national" data-cam="yes"><h4>東京都立大学</h4><div class="tags"><span class="badge gen">一般選抜（一部）・得点換算</span><span class="badge cam-yes">ケンブリッジ：同じ枠で利用可</span></div><dl><dt>英検</dt><dd>一般選抜の一部学部学科（都市環境・システムデザイン・健康福祉等、前期・後期）で任意提出により得点換算（200点満点）し、共通テスト外国語と高い方を採用します。目安：CSE2450→200点、2375→185点、2300→170点（級・合否不問、換算には調整あり）。準1級水準（2300）で170点換算、2級（1980）はそれ以下の換算帯です。</dd><dt>ケンブリッジ</dt><dd>一般選抜で同じ枠で利用できます（リンガスキルも可）。目安：Scale 170→200点、165→185点、160→170点。</dd></dl><p class="src">出典：<a href="https://www.tmu.ac.jp/entrance/faculty/36235.html">東京都立大学公式・一般選抜における外部英語検定の利用</a></p></article>
    </div>

    <h3 class="uni-group" data-group="private">私立大学（11校）― 一般選抜での換算・加点・出願資格が中心</h3>
    <div class="uni-grid" id="uniGridPrivate">
      <article class="uni" data-kind="private" data-cam="yes"><h4>早稲田大学</h4><div class="tags"><span class="badge gen">一般選抜（学部限定）</span><span class="badge cam-yes">ケンブリッジ：文系2学部で可</span></div><dl><dt>英検</dt><dd>文・文化構想「英語4技能テスト利用方式」（一般）：CSE2200以上＋各技能500以上が出願資格（級・合否不問）。当日は国語・地歴のみで判定します。国際教養（一般）：合格級で加点＝2級+7点、準1級+14点、1級+20点（任意提出）。他学部の一般選抜は活用なし。2級で国際教養+7点、文系2学部はCSE2200が関門です。</dd><dt>ケンブリッジ</dt><dd>文・文化構想でScale 160以上が出願資格です（対象はB2 First／C1 Advanced／C2 Proficiencyのみ、各技能基準あり）。国際教養の加点対象には含まれません。</dd></dl><p class="src">出典：<a href="https://admission.waseda.jp/youkou/waseda-2026.pdf">早稲田大学公式2026一般選抜要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="no"><h4>慶應義塾大学</h4><div class="tags"><span class="badge gen">一般選抜（文学部のみ）</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>文学部・一般選抜のみ：「英語（外部試験利用）」を選択でき、CSE2500以上（級・合否不問）で外国語（150点）に得点換算します（換算方法は非公表、当日の外国語は免除）。他学部は活用なし。準1級合格（2304）だけでは不足し、同級受験で2500以上が必要です。</dd><dt>ケンブリッジ</dt><dd>活用なし。文学部の外部試験利用の対象は英検のみと公式要項・FAQに明記されています。</dd></dl><p class="src">出典：<a href="https://www.keio.ac.jp/ja/admissions/faculty/faq/general-admissions/">慶應義塾大学公式FAQ</a>／<a href="https://www.keio.ac.jp/fixed-files/2026_ippan_youkou.pdf">2026一般選抜要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>上智大学</h4><div class="tags"><span class="badge gen">一般選抜（全学部）・加点／みなし</span><span class="badge cam-yes">ケンブリッジ：同じCEFR枠</span></div><dl><dt>英検</dt><dd>全学部・一般選抜：学部学科試験・共通テスト併用方式でCEFR A2以上を任意提出すると共通テスト外国語に加点（満点上限）：CSE1700（A2）+5点、1950（B1）+10点、2300（B2）+20点、2600（C1）+30点。共通テスト利用方式はB2以上でみなし得点（B2→180点、C1以上→200点）と実得点の高い方を採用。2級（B1）で+10点、準1級（B2）で+20点／180点みなし。なおTEAPスコア利用方式では英検は使えません（2028年度から準1級・1級のCSE提出を可能にする予定と発表）。</dd><dt>ケンブリッジ</dt><dd>一般選抜で同じCEFR枠で利用できます（リンガスキルも可）：120（A2）+5点、140（B1）+10点、160（B2）+20点、180（C1）+30点。共テ利用は160→180点・180→200点みなし。</dd></dl><p class="src">出典：<a href="https://passnavi.obunsha.co.jp/univ/2470/eiken/">旺文社パスナビ</a>／<a href="https://www.kawai-juku.ac.jp/cambridge-english/pdf/2026ippan_20250910_3.pdf">河合塾2026一般一覧</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>東京理科大学</h4><div class="tags"><span class="badge gen">一般選抜A方式・出願資格</span><span class="badge cam-yes">ケンブリッジ：Scale 140以上</span></div><dl><dt>英検</dt><dd>一般・A方式（2教科＋英語資格検定、昼間学部）：CSE1950以上が出願資格です（級・合否不問）。合否は共通テスト2教科で判定し、スコアによる加点はありません。総合型（英語資格検定＋特定教科評価）も同基準。2級合格水準（1980）で出願資格を満たします。</dd><dt>ケンブリッジ</dt><dd>同じくScale 140以上（B1 Preliminary水準）が出願資格です（リンガスキルは不可）。</dd></dl><p class="src">出典：<a href="https://www.tus.ac.jp/today/archive/2025/GeneralExamGuidelines_2026.pdf">東京理科大学公式2026一般選抜要項</a>／<a href="https://www.tus.ac.jp/admissions/university/list/general/method_a2/">公式A方式案内</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>学習院大学</h4><div class="tags"><span class="badge gen">一般選抜プラス試験・得点換算</span><span class="badge cam-yes">ケンブリッジ：換算可</span></div><dl><dt>英検</dt><dd>一般・プラス試験：国際社会科学は得点換算（英語筆記なし）＝2級合格・CSE1980→100点、2120→110点、2260→120点、準1級2304→130点、2540→140点、1級2630→150点（150点満点）。理・物理プラスは準2級・CSE1800等が出願基準（代表例）。2級合格から換算が始まり、準1級で130点になります。</dd><dt>ケンブリッジ</dt><dd>国際社会科学プラスでScale 140→100点～185→150点に換算。理・物理プラスは140以上が出願基準の一つです。</dd></dl><p class="src">出典：<a href="https://www.univ.gakushuin.ac.jp/news/general_guide.pdf">学習院大学公式・一般選抜募集要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>明治大学</h4><div class="tags"><span class="badge gen">一般選抜・換算／みなし満点</span><span class="badge cam-yes">ケンブリッジ：出願資格として可</span></div><dl><dt>英検</dt><dd>全学部統一（英語4技能方式、国際日本・経営・農・総合数理）：2級合格・CSE1980→満点の80％、2088→90％、準1級合格→100％（みなし満点）に換算し英語は免除。学部別では国際日本は準1級合格が出願資格、経営（共テ併用型）はCSE2200＋各技能530で出願可・2467で+20点・2630で+30点、商は2級が出願資格。2級で8割換算、準1級で満点換算が代表形です。</dd><dt>ケンブリッジ</dt><dd>全学部統一でScale 140以上が出願資格（換算対象）。学部別・国際日本は160以上が出願資格です（河合塾一覧）。</dd></dl><p class="src">出典：<a href="https://passnavi.obunsha.co.jp/univ/3120/eiken/">旺文社パスナビ</a>／<a href="https://www.meiji.ac.jp/exam/information/qa/index.html">明治大学公式入試Q&amp;A</a></p></article>
      <article class="uni" data-kind="private" data-cam="no"><h4>青山学院大学</h4><div class="tags"><span class="badge gen">一般選抜（学部限定）</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>学部限定・一般選抜：国際政治経済B方式はCEFR A2以上（CSE1700）が出願資格で、B1（1950）+5点、B2（2300）+10点、C1（2600）+15点。総合文化政策A方式はCSE2100以上が出願資格。文学部英米文D方式は合格級＋CSEの提出が必須（下限なし、判定に使用）。2級（B1）で国際政治経済+5点、準1級（B2）で+10点です。</dd><dt>ケンブリッジ</dt><dd>活用なし。公式要項の対象試験は英検・IELTS・TOEFL・TOEIC・TEAP・GTECで、ケンブリッジは含まれません（河合塾のケンブリッジ活用一覧にも掲載なし）。</dd></dl><p class="src">出典：<a href="https://www.aoyama.ac.jp/wp-content/uploads/2026/04/ad_2026_ippan_kyotsutest_20260410_jJ9si.pdf">青山学院大学公式2026一般選抜要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>立教大学</h4><div class="tags"><span class="badge gen">一般選抜（全学部）・必須提出</span><span class="badge cam-yes">ケンブリッジ：対象（換算値は未確認）</span></div><dl><dt>英検</dt><dd>一般選抜（全学部、文学部2/11日程を除く）：独自英語試験がなく、外部検定スコアか共通テスト英語の提出が必須です。スコアは統計処理で得点化（換算値は非公表、級・下限の指定なし）。共通テスト利用ではCSE2450→200点（100％）、2355→180点、2265→160点、2170→140点に換算。2級でも提出できますが、換算で効くのはCSE2170以上が目安です。</dd><dt>ケンブリッジ</dt><dd>一般・共通テスト利用とも対象です（リンガスキルも可）。一般選抜は得点化、共テ利用は換算表がありますが、ケンブリッジ単独の換算数値は<b>未確認</b>です。</dd></dl><p class="src">出典：<a href="https://www.rikkyo.ac.jp/admissions/undergraduate/generalguideline/mknpps0000010kwl-att/mknpps000005bupg.pdf">立教大学公式2026一般入試要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="yes"><h4>中央大学</h4><div class="tags"><span class="badge gen">一般選抜・英語外部試験利用方式</span><span class="badge cam-yes">ケンブリッジ：利用可</span></div><dl><dt>英検</dt><dd>一般・英語外部試験利用方式（経済・商・文・総合政策・国際経営・理工系ほか）：代表下限は2級以上を受験しCSE1980以上（合否不問）で出願資格＋スコアを英語得点に換算（学部により150点／200点満点）。学部差が大きく、商（フリーメジャー）はCSE2150（資格のみ・判定は他教科）、文・英語文学文化は2120、総合政策は2300台が出願資格で別途加点があります。2級水準で多くの学部の入口に立ちます。</dd><dt>ケンブリッジ</dt><dd>同方式で利用できます（リンガスキルも可）：代表値は140以上（文・英語文学文化は153以上、総合政策は150以上。A2 Key以上／B1 Preliminary以上を受験した者が対象等の条件あり）。</dd></dl><p class="src">出典：<a href="https://www.chuo-u.ac.jp/common_d/connect/admission/2026/youkou_pdf/2026_youkou.pdf">中央大学公式2026入学試験要項</a></p></article>
      <article class="uni" data-kind="private" data-cam="unk"><h4>法政大学</h4><div class="tags"><span class="badge gen">一般選抜・出願資格型（英語免除）</span><span class="badge cam-unk">ケンブリッジ：一般の基準値は未確認</span></div><dl><dt>英検</dt><dd>一般・英語外部試験利用入試（出願資格型）：基準を満たせば英語が免除され1科目で受験できます。代表例：社会・経営・人間環境・情報科学等は2級合格、法・文学部英文等・経済（国際経済）・国際文化は準1級合格。GIS（グローバル教養）は換算型で準1級合格＋CSE2500→英語130点に換算（注：2027年度からGISの一般・英語外部試験利用入試は廃止予定と公式発表）。2級で過半の学部、準1級で難関学部群の出願資格が得られます。</dd><dt>ケンブリッジ</dt><dd>総合型では利用可：国際文化（分野優秀者）・法−国際政治（英語外部試験利用自己推薦）で162以上、経営−経営戦略（グローバル体験公募推薦）で150が出願要件の一つ。一般・英語外部試験利用でのケンブリッジの学部別基準値は<b>未確認</b>です。</dd></dl><p class="src">出典：<a href="https://passnavi.obunsha.co.jp/univ/3050/eiken/">旺文社パスナビ</a>／<a href="https://nyushi.hosei.ac.jp/nyushi/seido/check/">法政大学公式・変更点</a></p></article>
      <article class="uni" data-kind="private" data-cam="no"><h4>東洋大学</h4><div class="tags"><span class="badge gen">一般選抜・得点換算</span><span class="badge cam-no">ケンブリッジ：活用なし</span></div><dl><dt>英検</dt><dd>全学部：一般（前期）・共通テスト利用（前期）・総合型（基礎学力テスト型）で得点換算＝CSE2304→100点（共テ利用は200点）、2150→90点（180点）、1980→80点（160点）。当日英語を受けた場合は高い方を採用します。対象は1級・準1級・2級の受験者（合否不問）。2級合格ライン（1980）で80点、準1級ライン（2304）で満点という、最も分かりやすい換算表の一つです。</dd><dt>ケンブリッジ</dt><dd>活用なし。対象試験は英検・GTEC・TEAP・IELTSのみと公式に明記されています。本校の生徒にとっては、英検のスコアを東洋大学でどう使うかが中心になります。</dd></dl><p class="src">出典：<a href="https://passnavi.obunsha.co.jp/univ/2910/eiken/">旺文社パスナビ</a>／<a href="https://member.nyushi.toyo.ac.jp/nyushi/plan/general/search/">東洋大学公式・一般入試案内（対象試験一覧）</a></p></article>
    </div>
    <p style="font-size:.85rem;color:var(--muted);margin-top:14px">補足：河合塾の2026年度調査でも、一般選抜で英語資格を利用する国公立大学は全体の約16％（28校）に対し、私立大学は半数超（320校）とされています（出典：河合塾一覧／<a href="https://resemom.jp/article/2025/09/02/83195.html">リセマム報道</a>）。上の25校の実態とも一致します。</p>
  </section>

  <!-- overseas universities -->
  <section aria-labelledby="ov-h">
    <div class="sec-head">
      <div class="no">OVERSEAS LIST — 海外大学リスト（上乗せ）</div>
      <h2 id="ov-h">海外大学は、力がついた先の「上乗せ」として</h2>
      <p>海外大学には偏差値の序列がありません。そこで8か国・地域の大学を、本校の中心帯（高3でIELTS 5.5〜6.5、最上位層は7.0前後）に合わせて「挑戦／適正／安全」の3段階で整理しました。各大学について、必要なIELTS・年間学費の目安・出願ルートに加え、<strong>ケンブリッジ英語検定がその大学の学部出願で実際に使えるか</strong>を公式ページで1校ずつ確認した結果も併記します。国名を開くと大学一覧が見られます。</p>
    </div>
    <div class="update-box" role="note">
      <b>調査日：2026年10月30日。</b>ランキングはQS2026の目安、学費は出典のある概数で、学部・プログラムで大きく変わります。人気プログラム（コンピュータサイエンス、ビジネス、心理学、医療系等）は、最低ラインよりIELTSが0.5〜1.0高いことが普通です。円換算の前提：£1≒200円、US$1≒150円、CAD1≒110円、AUD1≒100円、€1≒175円、NZ$1≒90円、HK$1≒19円、S$1≒115円、RM1≒35円。<b>ビザ・卒業後就労制度は2026年以降も変更が相次いでいるため、本校では年度ごとに公式情報で再確認し、このリストを定期的に更新します。</b>出願前に必ず各大学の当該プログラム公式ページで最新値を確認してください。
    </div>
    <div class="grade-row">
      <div class="grade"><b>挑戦</b>IELTS 7.0前後（または6.5＋各バンド高得点）＋校内成績最上位。QS概ねTop50。国内難関大学併願層の「上乗せ」です。</div>
      <div class="grade"><b>適正</b>IELTS 6.5（各バンド6.0）＋成績上位。QS概ね50〜200位。中心帯の上限〜最上位層の本命です。</div>
      <div class="grade"><b>安全</b>IELTS 6.0〜6.5、またはIELTS 5.0〜5.5で入れるファウンデーション／パスウェイ経由で進学保証に近い形。QS概ね200位以下。英語が伸びきらなくても進学自体は確保できる受け皿です。</div>
    </div>
    <div class="cross">
      <div class="card"><h3>IELTS 6.5で届く範囲</h3><p>IELTS 6.5（各バンド6.0）は、本校の中心帯の上限であり、世界標準では「名門の入口」に一致します。カナダはトロント・UBCを含むほぼ全ての名門の最低ラインが6.5で、6.5の「効き」が最も大きい国の一つです。オーストラリアもメルボルン・シドニー・モナシュ・クイーンズランドを含むGo8級の標準ラインが6.5です。ニュージーランドは全8大学の学部が6.0標準のため、6.5あれば英語面は全校充足します。一方、UCLA（最低7.0、実質7.5）や英国の7.0〜7.5プログラム、Oxbridge・医学系には届きません。IELTS 6.0ではNZ全大学、リーズ、ワシントン大学シアトルの最低ライン、アリゾナ州立、マーストリヒト／ラドバウド、香港中文大学などに届き、5.5では直接入学はほぼ閉ざされ、ファウンデーション／パスウェイが主戦場になります。</p></div>
      <div class="card"><h3>ケンブリッジが海外で使えるか（50大学・ルート確認）</h3><p>確認結果は、<b>使える41校／使えない7校／未確認2件</b>でした。英・加・豪・NZ・蘭ではほぼ全面的にC1 Advanced／C2 Proficiencyが認められ、必要スコアは169（IELTS 6.0相当）〜185（IELTS 7.0〜7.5相当）の範囲です。B2 Firstが使えるのは例外的なケース（マーストリヒトの一部、ワイカト、マッセイ、アリゾナ州立、HBOの一部、サンウェイ等）で、多くの大学はC1 Advanced以上を要求します。米国は差が大きく、UCLA・パデュー・ワシントン大学シアトル・グリネルは使えません。だから海外の本命は原則IELTSで仕上げ、ケンブリッジは「使える大学では併用する」位置づけです。</p></div>
      <div class="card"><h3>英語が伸びきらなかった場合の受け皿</h3><ul><li><b>英国</b>：INTO・NCUK等のファウンデーション（入口IELTS 5.5、延長型5.0）。進学保証型が多く確実性は高いが、進学先は提携範囲に限られます。</li><li><b>豪州・NZ</b>：ファウンデーション／ディプロマ（入口5.5前後／NZはStandard 5.0〜）。ディプロマ修了で2年次編入型は時間ロスが小さい形もあります。</li><li><b>マレーシア</b>：MUFY等のファウンデーション、Monash English（5.5〜6.0、10週RM8,000／20週RM12,600の例）。費用が安く「英語で1年使う」コストが最も小さい受け皿です。</li><li><b>米国</b>：コミュニティカレッジ＋ESL、条件付き合格。編入・単位移行は本人次第で保証はありません。</li><li><b>香港・シンガポール</b>：実質なし。「英語が届かなければ選ばない」国として位置づけるべきです。</li></ul></div>
      <div class="card"><h3>学費総額が抑えられる順（学費のみ単純積算・生活費別）</h3><ul><li>マレーシア分校（Monash Malaysiaビジネス、3年）：約545万円</li><li>オランダHBO（4年）約630万円／WO（3年、資格ルート確保後）約735万円</li><li>ニュージーランド3年制（ワイカト／カンタベリー級）：約980万円</li><li>シンガポール国立大＋Tuition Grant（4年）：約985万円 ※卒業後3年間の就労義務（ボンド）とセット</li><li>カナダ中堅（ヨーク級、4年）：約1,540万円</li><li>英国ファウンデーション＋3年（マンチェスター級）：約2,400万円</li><li>米国私立リベラルアーツ定価（4年、給付前）：総費用で約5,800万円。ただしニード給付で実支払は家庭次第で大幅に下がり得ます</li></ul><p>生活費まで含めると順位は動き得ます（ロンドン、シドニー、トロント、香港、アムステルダムは住宅費が高い）。</p></div>
    </div>

    <div class="card fee-cmp" aria-label="日本の大学の学費との比較">
      <h3>日本の大学の学費と比べると ― 比較の基準</h3>
      <p class="intro">海外の学費だけを見ると高い・安いの感覚がつかみにくいため、文部科学省の公式調査に基づく日本の大学の学費を、同じ「在学期間の総額（学費のみ・生活費別）」で並べます。海外の代表例は上の「学費総額が抑えられる順」と同じ数字です。海外は為替や値上げで動きますが、桁の違いは大きくは変わりません。</p>
      <div class="table-wrap" style="margin-top:16px">
        <table>
          <thead><tr><th scope="col">区分（日本）</th><th scope="col">入学料の目安</th><th scope="col">年間授業料等の目安</th><th scope="col">4年間の総額の目安</th></tr></thead>
          <tbody>
            <tr><th scope="row">国立大学</th><td>28.2万円（標準額）</td><td>53.58万円（標準額）</td><td><b>約243万円</b></td></tr>
            <tr><th scope="row">公立大学（地域内）</th><td>約23万円（平均）</td><td>約53.6万円</td><td><b>約237万円</b></td></tr>
            <tr><th scope="row">公立大学（地域外）</th><td>約39万円（平均）</td><td>約53.6万円</td><td><b>約253万円</b></td></tr>
            <tr><th scope="row">私立大学（文科系）</th><td colspan="2">初年度納付金には入学料・授業料・施設設備費等を含む</td><td><b>約419万円</b></td></tr>
            <tr><th scope="row">私立大学（理科系）</th><td colspan="2">初年度納付金には入学料・授業料・施設設備費等を含む</td><td><b>約567万円</b></td></tr>
            <tr><th scope="row">私立大学（全平均）</th><td colspan="2">文系・理系・医歯系等を含む全体の平均</td><td><b>約480万円</b></td></tr>
          </tbody>
        </table>
      </div>
      <div class="fee-bars" role="img" aria-label="4年間（海外は所定の修業期間）の学費総額の比較グラフ。日本の国立約243万円、公立地域内約237万円、私立文系約419万円、私立理系約567万円に対し、マレーシア分校3年約545万円、オランダHBO4年約630万円、ニュージーランド3年約980万円、カナダ中堅4年約1,540万円、英国ファウンデーション込み約2,400万円。">
        <div class="fb-head">日本 ― 4年間の総額</div>
        <div class="fee-bar jp"><span class="fb-name"><b>公立（地域内）</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:9.9%"></span></span><span class="fb-val">約237万円</span></div>
        <div class="fee-bar jp"><span class="fb-name"><b>国立</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:10.1%"></span></span><span class="fb-val">約243万円</span></div>
        <div class="fee-bar jp"><span class="fb-name"><b>公立（地域外）</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:10.5%"></span></span><span class="fb-val">約253万円</span></div>
        <div class="fee-bar jp"><span class="fb-name"><b>私立・文科系</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:17.5%"></span></span><span class="fb-val">約419万円</span></div>
        <div class="fee-bar jp"><span class="fb-name"><b>私立・全平均</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:20%"></span></span><span class="fb-val">約480万円</span></div>
        <div class="fee-bar jp"><span class="fb-name"><b>私立・理科系</b></span><span class="fb-track"><span class="fb-fill" style="display:block;width:23.6%"></span></span><span class="fb-val">約567万円</span></div>
        <div class="fb-head">海外 ― 学費のみの単純積算（生活費別・上のランキングと同じ数字）</div>
        <div class="fee-bar"><span class="fb-name"><b>マレーシア分校</b>（Monash Malaysia・ビジネス、3年）</span><span class="fb-track"><span class="fb-fill" style="display:block;width:22.7%"></span></span><span class="fb-val">約545万円</span></div>
        <div class="fee-bar"><span class="fb-name"><b>オランダHBO</b>（4年）</span><span class="fb-track"><span class="fb-fill" style="display:block;width:26.3%"></span></span><span class="fb-val">約630万円</span></div>
        <div class="fee-bar"><span class="fb-name"><b>ニュージーランド</b>（ワイカト／カンタベリー級、3年）</span><span class="fb-track"><span class="fb-fill" style="display:block;width:40.8%"></span></span><span class="fb-val">約980万円</span></div>
        <div class="fee-bar"><span class="fb-name"><b>カナダ中堅</b>（ヨーク級、4年）</span><span class="fb-track"><span class="fb-fill" style="display:block;width:64.2%"></span></span><span class="fb-val">約1,540万円</span></div>
        <div class="fee-bar"><span class="fb-name"><b>英国</b>（ファウンデーション＋3年、マンチェスター級）</span><span class="fb-track"><span class="fb-fill" style="display:block;width:100%"></span></span><span class="fb-val">約2,400万円</span></div>
      </div>
      <p class="src-note">出典：文部科学省の公式調査（国公立大学の授業料・入学料の標準額と平均額、私立大学入学者に係る初年度学生納付金平均額の調査）に基づく目安です。私立の総額は初年度納付金と2年目以降の納付金から積算した概数で、学部・大学で大きく異なります。ポイントは、海外で最も学費が抑えられるマレーシア分校（3年・約545万円）でも、日本の私立文系の4年総額（約419万円）を上回り、国立（約243万円）の2倍を超えることです。オランダHBO（約630万円）は日本の私立理科系（約567万円）と近い水準まで下がりますが、それ以外の主要ルートは4年間で1,000万円単位の差が開きます。だからこそ本校では、進路の主体を国内大学に置き、海外は「上乗せ」として位置づけています。</p>
    </div>

    <details class="country"><summary>イギリス ― 日本の高卒だけでは原則直接入学できず、ファウンデーションが標準</summary><div class="country-body">
      <p class="country-note">制度の要点：日本の高校卒業資格は英国大学進学資格として認められておらず、学部進学前に約9か月〜1年のファウンデーションで学ぶのが標準です（IB／A-level取得者は直接出願可）。学部は3年制（スコットランドは4年）、出願はUCAS（最大5コース）。卒業後就労（Graduate visa）は2026年末までの申請で2年、<b>2027年1月1日以降の申請は18か月に短縮</b>されます。Oxbridge・Imperial・医学部等はファウンデーション進学を認めません。出典：<a href="https://tobitate-mext.jasso.go.jp/countryguide/uk/">文科省／JASSO「トビタテ」国別ガイド</a></p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>UCL（QS 9位）</b><span class="meta">IELTS 6.5〜7.5（プログラム別）／年間学費 £32,000〜47,000（約640万〜940万円）／UCAS。日本高卒のみでは資格不足で、IB/A-level等が前提です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency。レベル制（例：Level 1＝176・各169以上）。出典：<a href="https://www.ucl.ac.uk/prospective-students/study-abroad-at-ucl/how-apply/english-language-requirements">UCL公式</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>エディンバラ大学（QS 34位）</b><span class="meta">IELTS 6.5（一部7.0）／年間学費 £20,950〜54,650（学部レンジ、約420万〜1,090万円）／UCAS。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency。学部標準の目安は合計176・各162以上（プログラムにより185/169等もあり、有効期限3.5年以内）。出典：<a href="https://study.ed.ac.uk/postgraduate/applying/entry-requirements/english-language">エディンバラ大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>マンチェスター大学（QS 35位）</b><span class="meta">IELTS 6.0〜7.5、標準6.5／年間学費 £26,000〜39,900（約520万〜800万円）／UCAS、INTOファウンデーションからの進学保証あり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency、プログラム別（例：176・各169以上）。出典：<a href="https://www.alliancembs.manchester.ac.uk/study/undergraduate/entry-requirements/language-requirements/">マンチェスター大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>リーズ大学（QS 86位）</b><span class="meta">IELTS 6.0（各バンド5.5〜）／年間学費 £28,750〜32,750（約575万〜655万円）／UCAS。NCUK／INTO Manchester経由の出願も可。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced Grade C以上、C2 Proficiency Grade C以上（大学最低基準）。出典：<a href="https://business.leeds.ac.uk/masters/doc/english-language-requirements-2">リーズ大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（経由型）</span><span><b>INTO University of Manchester ファウンデーション → マンチェスター大学等</b><span class="meta">ファウンデーション入学：UKVI IELTS 5.5（Writing 5.5）、延長型は5.0／ファウンデーション £27,495〜。所定成績で進学保証型。日本高卒＋IELTS 5.5で入れる現実的な名門ルートです。</span><span class="meta">ケンブリッジ：<b>未確認</b> ― 公式コースページは「UKVI IELTSまたは同等のUKVI試験」のみで、Cambridgeを名指ししていません。出典：<a href="https://www.manchester.ac.uk/study/international/admissions/foundation-courses/international-students/">マンチェスター大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（経由型）</span><span><b>INTO UEA（イースト・アングリア大学）ファウンデーション → UEA等</b><span class="meta">4ターム型：IELTS 4.5〜（掲載例）／標準型は5.0〜5.5が目安／ファウンデーション £19,950。進学保証型パスウェイ。UEA本科はIELTS 6.0、学費 £20,600前後のプログラム例があります。</span><span class="meta">ケンブリッジ：<b>未確認</b> ― IELTS 4.5〜5.5のみが公式・IELTS機関ページに記載され、Cambridgeの名指しはありません。出典：<a href="https://ielts.org/receiving-organisations/into-university-of-east-anglia">IELTS機関ページ</a></span></span></div>
    </div></details>

    <details class="country"><summary>アメリカ ― 日本の高卒で直接出願可。奨学金は私立リベラルアーツが手厚い</summary><div class="country-body">
      <p class="country-note">制度の要点：4年制、日本の高校卒業資格で直接出願可。出願はCommon App／大学独自／UC出願（カリフォルニア大学系は独自、11月締切）など大学群で異なります。SAT/ACTはテスト・オプショナル化が進みますが、UC系はスコアを合否に使いません。州立トップ校（UCLA等）は留学生学部生に原則給付なしです。コミュニティカレッジ経由（2＋2）は「安全レベル」ではなく費用圧縮＋編入挑戦の複合ルートで、編入は保証されません。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>UCLA（QS 46位）</b><span class="meta">IELTS 最低7.0、合格競争上は7.5が目安とされる／学費等 $55,976、総費用（寮費等込）$84,770（約1,270万円）／UC出願。留学生学部生への奨学金・aidなしが公式方針。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― 認められるのはTOEFL、IELTS、Duolingoのみ。出典：<a href="http://www.admission.ucla.edu/Prospect/intl.htm">UCLA公式</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>ミドルベリー大学（リベラルアーツ）</b><span class="meta">公式最低なし（実質7.0〜7.5想定）／学費 $72,924、総費用 $97,386（約1,460万円）／Common App。留学生はneed-awareですが、合格すれば必要額を満たす給付があります。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 学部出願で「Cambridge English exam」のスコア提出が可能と公式明記。推奨最低水準としてC1 Advanced（Scale数値の指定なし）。出典：<a href="https://www.middlebury.edu/college/admissions/application-instructions-and-deadlines">Middlebury公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>パデュー大学（QS 88位、州立）</b><span class="meta">IELTS 6.5（各バンド6.0）／留学生学費 $32,104（約480万円）※別資料では$43,500前後と幅があり要確認／大学独自・Common App系。工学・CSは別途高競争。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― 受入試験はDuolingo、IELTS、TOEFL、ACT/SAT等で、Cambridgeは一覧にありません。出典：<a href="https://www.purdue.edu">パデュー大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>ワシントン大学シアトル校（州立）</b><span class="meta">学部最低 IELTS 6.0、推奨7.0／約$59,520（約890万円）／大学独自出願。CS等は学部内競争が激しい。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― TOEFL、IELTS、Duolingoのみ。出典：<a href="https://admit.washington.edu/apply/postbac/how-to-apply/english-proficiency/">UW公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正／挑戦</span><span><b>グリネル大学（リベラルアーツ）</b><span class="meta">IELTS 6.5／$71,788（約1,080万円）／Common App。留学生にもメリット奨学金（最大で学費の半額規模の例）＋ニード給付の伝統があります。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― 公式FAQ・要件ページとも「TOEFL、IELTS、Duolingoのいずれか必須」で、Cambridgeの記載はありません。出典：<a href="https://www.grinnell.edu/admission/apply/international/faq">Grinnell公式FAQ</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>アリゾナ州立大学 ASU（QS 200〜300位帯）</b><span class="meta">一般 IELTS 6.0（工学・看護6.5、ジャーナリズム7.0）／基本学費 $39,062、総費用見積 $69,906（約1,050万円）／大学独自出願。メリット奨学金（New American University Scholarship）あり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― B2 First／C1 Advanced／C2 Proficiency：170（一般）。看護・工学＝176、ジャーナリズム＝185。出典：<a href="https://admission.asu.edu/apply/international/undergrad/english-proficiency">ASU公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全／費用圧縮（別枠）</span><span><b>サンタモニカ・カレッジ（CC）→ UC系編入</b><span class="meta">CC入学時は低め（ESL併設）／CC州外学費 $10,656／年（約160万円）。UCLA編入合格者の92.4％がカリフォルニアCC出身、CCからのUCLA編入合格率26％というデータがある一方、<b>編入自体は保証されません</b>。寮はなく生活費は自己負担で高めです。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced Grade C以上、C2 Proficiency Grade C以上（公式PDF、2026年3月改訂）。出典：<a href="https://www.smc.edu/admission-aid/apply/international-students/documents/smc--iec-english-proficiency-3-24-26.pdf">SMC公式PDF</a></span></span></div>
    </div></details>

    <details class="country"><summary>カナダ ― IELTS 6.5の「効き」が最も大きい国の一つ。卒業後就労PGWPは学士で最大3年</summary><div class="country-body">
      <p class="country-note">制度の要点：日本の高校卒業資格で直接出願可（4年制）。オンタリオ州はOUAC（共通出願）、他は独自出願が多い形です。卒業後就労PGWPは、大学の学士号取得者は分野不問で最大3年。2024年11月以降はPGWP申請時に言語要件（大学学位はCLB 7目安）が追加されています。就学許可には州の証明書（PAL）や発行上限の運用があるため早めの出願が必須で、「合格＝入国」ではない前提で併願を組む必要があります。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>トロント大学（QS 29位）</b><span class="meta">IELTS 6.5（各バンド6.0以上）／CAD 61,720〜71,560（約680万〜790万円）／OUAC。学部で大きく異なり、工学・ビジネスは高額・高競争。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency：180・各170以上。出典：<a href="https://www.utm.utoronto.ca/future-students/admissions/english-language-requirements">トロント大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>ブリティッシュコロンビア大学 UBC（QS 40位）</b><span class="meta">IELTS 6.5（各バンド6.0以上）／CAD 47,079〜61,061、典型例53,082（約580万円）／大学独自出願＋Personal Profile（課外・人物評価）。</span><span class="meta">ケンブリッジ：<b>使える</b> ― B2 First／C1 Advanced／C2 Proficiency：180。出典：<a href="https://you.ubc.ca/applying-ubc/requirements/english-language-competency-ok/">UBC公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>マクマスター大学（QS =173位）</b><span class="meta">IELTS 6.5／CAD 約43,800〜47,500（約480万〜520万円）／OUAC。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 直接入学はC1 Advanced／C2 Proficiency 180・各176以上（2年以内）。パスウェイMELDは160。出典：<a href="https://future.mcmaster.ca/apply/requirements/english-proficiency/">McMaster公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>ウォータールー大学（QS =119位）</b><span class="meta">IELTS 6.5／CAD 約47,200（約520万円）／OUAC。CS・工学・Co-opは挑戦レベルに跳ね上がります。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 直接入学はC1 Advanced／C2 Proficiency 180・各176。パスウェイBASE／iBASEは170（2タームBASEは160）。出典：<a href="https://uwaterloo.ca/future-students/admissions/english-language-requirements">Waterloo公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>ヨーク大学（トロント、QS 400〜500位帯）</b><span class="meta">IELTS 6.5／CAD 32,397〜43,424（約360万〜480万円）／OUAC・直接。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency：各スコア180以上（プログラムにより上位要件あり）。出典：<a href="https://futurestudents.yorku.ca/requirements/language-tests">York公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>コンコルディア大学（モントリオール）</b><span class="meta">IELTS 6.5／CAD 約38,550（工学例、約420万円）／大学独自出願。モントリオールは生活費が比較的安い一方、冬季寒冷・仏語環境です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 学部直接入学：C1 Advanced 175（各165以上）／C2 Proficiency 190（各165以上）。出典：<a href="https://www.concordia.ca/admissions/undergraduate/requirements/english-language-proficiency.html">Concordia公式</a></span></span></div>
    </div></details>

    <details class="country"><summary>オーストラリア ― 学部は原則3年制。日本の高卒の扱いは大学ごとに確認が必須</summary><div class="country-body">
      <p class="country-note">制度の要点：年2回（2月／7月）入学、大学への直接出願（州の共通出願経由の場合もあり）。日本の高校卒業資格の扱いは大学で分かれ、ファウンデーション／ディプロマ経由が標準的な大学もあれば、成績次第で直接入学を認める大学もあります。<b>大学ごとに日本資格の換算表を必ず確認</b>してください。学生ビザ（Subclass 500）は生活費証明AUD 29,710／年が目安、卒業後は485ビザで学士2年が目安です。学期開始が2月のため、日本の卒業（3月）からは7月入学かファウンデーション開始時期の設計が必要です。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>メルボルン大学（QS 19位）</b><span class="meta">IELTS 6.5（各バンド6.0）／AUD 44,000〜58,000前後（約440万〜580万円）／直接出願。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 新しい学部表ではC1 Advanced：Level 1（IELTS 6.5相当）＝169、ただしWriting 170／Speaking 179／Reading 163／Listening 163。旧来の表記（176・各169等）も残っており移行期のため、出願コースでの確認が必要です。出典：<a href="https://study.unimelb.edu.au/how-to-apply/english-language-requirements/undergraduate-english-language-requirements">メルボルン大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>シドニー大学（QS =25位）</b><span class="meta">IELTS 6.5（一部7.0）／AUD 49,200〜61,700（約490万〜620万円）／直接・UAC。ファウンデーション経由もあり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 公式換算表（2026年7月版）：C1 Advanced／C2 ProficiencyともIELTS 6.5＝176、7.0＝185、7.5＝191。出典：<a href="http://www.sydney.edu.au/content/dam/corporate/documents/study/how-to-apply/english-language-concordance-table-july-2026.pdf">シドニー大学公式換算表</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>モナシュ大学（QS =36位）</b><span class="meta">IELTS 6.5（各バンド6.0）／AUD 約55,700（約560万円）／直接、Monash CollegeのDiploma・Foundation経由もあり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― Level A（多くの学部）：C1 Advanced 176／C2 Proficiency 176、各169以上。出典：<a href="https://www.monash.edu/study-abroad/inbound/apply/english-requirements">Monash公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>クイーンズランド大学（QS 42位）</b><span class="meta">IELTS 6.5／AUD 41,120〜51,200（約410万〜510万円）／直接出願。</span><span class="meta">ケンブリッジ：<b>使える</b> ― CAE／CPE 合計176・各169以上（大学最低基準、上位プログラムは変動）。出典：<a href="https://policies.uq.edu.au/document/view-current.php?id=231&amp;version=1">UQ公式ポリシー</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>QUT クイーンズランド工科大学（QS 200位前後）</b><span class="meta">IELTS 6.5（標準）／AUD 38,900〜44,300前後（約390万〜440万円）／直接、QUT Collegeの英語・パスウェイをパッケージ可。留学生向け20〜25％学費免除奨学金の例があります。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced 176・各169以上（2年以内）。出典：<a href="https://www.qut.edu.au/courses/bachelor-of-human-services">QUT公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（経由型）</span><span><b>マッコーリー大学等へのFoundation／Diploma</b><span class="meta">Foundation入学 IELTS 5.5（各5.0）の例。日本高卒相当の成績＋IELTS 5.5前後で入れる設計が多く、「英語が届かない場合」の標準受け皿です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 学部（Competent）＝C1 Advanced／C2 Proficiency 180・各169。標準ファウンデーション（Functional）＝162・各154。出典：<a href="https://policies.mq.edu.au/document/view.php?id=360">Macquarie公式ポリシー</a></span></span></div>
    </div></details>

    <details class="country"><summary>オランダ ― 学費は抑えられるが、日本の高卒＝HAVO相当で研究大学（WO）へは直接入れない</summary><div class="country-body">
      <p class="country-note">制度の要点（最重要）：Nuffic（オランダの学歴評価機関）の公式評価では<b>日本の高校卒業証明書＝HAVO相当</b>。研究大学（WO）はVWO相当を要求するため、日本高卒だけではWOに直接入れないのが原則です。現実的なルートは、(a) 応用科学大学（HBO）に直接入り1年修了後にWOへ移る、(b) WO提携のファウンデーションを経由する、(c) IB/A-level等を別途取得する、のいずれか。下のWO各校のIELTS・学費は「入学資格を満たした後の基準」として読んでください。出願はStudielink＋大学ポータル。人気プログラムは定員制（Numerus Fixus）で締切が早いものが多く、最大のボトルネックは学費ではなく住宅不足（特にアムステルダム、ユトレヒト）です。出典：<a href="https://www.nuffic.nl/en/education-systems/japan">Nuffic公式</a></p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>アムステルダム大学 UvA（QS 53位）</b><span class="meta">IELTS 6.5（各バンド6.0）／学部 €13,900〜21,800、公式例：人文系 €17,600（約310万円）／Studielink。日本高卒は資格不足でファウンデーション等が前提。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency 180・各180以上。B2 Firstは不可。出典：<a href="https://www.uva.nl/en/programmes/bachelors/business-administration/application-and-admission/international-prior-education/entry-requirements.html">UvA公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>ユトレヒト大学（QS 110位前後）</b><span class="meta">IELTS 6.5〜7.0（プログラム別）／€13,270〜16,706（約230万〜290万円）／Studielink。</span><span class="meta">ケンブリッジ：<b>使える</b> ― EMIレベル別。C1 176（各169）／C2 180（各169）、上位は185（各176以上）。B2 Firstは明示的に不可。出典：<a href="https://www.uu.nl/en/organisation/university-college-utrecht/how-to-apply/degree-students/entry-requirements">ユトレヒト大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>フローニンゲン大学（QS 100位前後）</b><span class="meta">IELTS 6.5／€13,100〜16,823（約230万〜295万円）／Studielink。地方都市で家賃がアムステルダムより低めです。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency 169、Speaking 165／Writing 165／Listening 160／Reading 160（学部により180等もあり）。出典：<a href="https://www.rug.nl/feb/education/admission-application/apply-bsc/int-diploma/step-1?lang=en">フローニンゲン大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>マーストリヒト大学（QS 200位前後）</b><span class="meta">学士 IELTS 6.0／€13,200〜18,400（約230万〜320万円）／Studielink。PBL（課題解決型少人数教育）で知られます。</span><span class="meta">ケンブリッジ：<b>使える</b> ― プログラム依存で幅が広く、例：Urban Sustainability StudiesはB2 First 176以上でも可。出典：<a href="https://www.maastrichtuniversity.nl/education/bachelor/programmes/urban-sustainability-studies/admission-requirements">マーストリヒト大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>ラドバウド大学（ナイメーヘン）</b><span class="meta">IELTS 6.0（全バンド6.0）／€13,793前後（約240万円）／Studielink。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 最低ティアの学士：C1 Advanced 169（各169以上）／C2 Proficiency 180（各169以上）。出典：<a href="http://www.ru.nl/en/education/application-and-admission/language-requirements/english-language-requirements-for-bachelors/minimum-test-scores">ラドバウド大学公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（直接可）</span><span><b>応用科学大学 HBO 各校（例：アムステルダム応用科学大学、ハンゼ等）</b><span class="meta">IELTS 6.0〜6.5が一般的／€7,000〜11,000／年が目安（約120万〜190万円）。<b>日本の高校卒業（HAVO相当）で直接入学しやすい唯一のオランダ・ルート</b>です。4年制・実務寄りで、QS総合ランキング対象外の校が多い形です。</span><span class="meta">ケンブリッジ：<b>使える（機関による）</b> ― 代表例：Breda UAS＝B2 First／C1 Advanced／C2 Proficiency、合計169・Speaking 169以上。機関ごとに要件が異なるため各校確認が必要です。出典：<a href="https://www.buas.nl/en/international-students/admission-and-application/admission-requirements">Breda UAS公式</a></span></span></div>
    </div></details>

    <details class="country"><summary>香港・シンガポール ― 英語で学位が完結。ただし「安全」と呼べる校は相対的なものだけ</summary><div class="country-body">
      <p class="country-note">制度の要点：共通出願はなく各大学へ直接出願します（香港のJUPASは現地生用で、留学生はNon-JUPAS／国際出願）。シンガポールの国立大学はMOE Tuition Grantを受けると学費がほぼ半額になる代わりに、<b>卒業後3年間シンガポール登録企業で働く義務（ボンド）</b>が生じ、破ると補助額＋利息の返還義務があります。香港は寮が不足し民間家賃が極めて高く、シンガポールも生活費・家賃が高い地域です。日本の高校の資格換算・追加試験（SAT等）の要否は大学ごとに確認が必要です。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>シンガポール国立大学 NUS（QS 8位）</b><span class="meta">IELTS 6.5（Reading/Writing 6.5）／Grant有：S$21,400（約246万円）／無：S$36,650〜39,700／直接出願。Grantは3年ボンド付き。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced：180（有効期限2年）。出典：<a href="https://www.nus.edu.sg/oam/docs/default-source/default-document-library/english-test-scores.pdf?sfvrsn=316d6c_9">NUS公式PDF</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>南洋理工大学 NTU（QS 12位）</b><span class="meta">IELTS 6.5／Grant有：S$21,400／無：S$36,350〜40,600／直接出願。Grantは3年ボンド付き。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced：合計170・Writing 170・Speaking 170（2年以内）。C2 Proficiencyの記載はありません。出典：<a href="https://www.ntu.edu.sg/admissions/undergraduate/admissions/general-admission-requirements">NTU公式</a></span></span></div>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>香港大学 HKU（QS 11位）</b><span class="meta">IELTS 6.5／非STEM US$32,235／STEM US$36,104（約480万〜540万円、2027/28公表値）／Non-JUPAS直接出願。面接があり得ます。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― 学部（国際資格）の公式一覧にCambridge English Qualificationsの記載はありません（大学院のページにはCPE Grade Cの記載がありますが学部ではありません）。出典：<a href="https://admissions.hku.hk/apply/international-qualifications/english-language-requirement">HKU公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>香港中文大学 CUHK（QS =32位）</b><span class="meta">IELTS 6.0（BBA等は6.5）／HK$214,000（約410万円）／Non-JUPAS直接出願。入学奨学金の自動審査あり。</span><span class="meta">ケンブリッジ：<b>使えない</b> ― Non-JUPASの公式一覧にCambridge English Qualificationsの記載はありません。出典：<a href="https://admission.cuhk.edu.hk/application/non-jupas/language-requirements/">CUHK公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>香港科技大学 HKUST（QS 44位）</b><span class="meta">IELTS 6.0〜6.5（プログラム別）／HK$215,000前後（約410万円）／直接出願。理系・ビジネスに強い大学です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced（CAE）Grade C（Scale数値の指定なし）。出典：<a href="https://join.hkust.edu.hk/oas/elar.pdf">HKUST公式PDF</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（相対的）</span><span><b>嶺南大学 Lingnan（香港）</b><span class="meta">IELTS 6.0／US$22,565（2026/27、約340万円）／直接出願。リベラルアーツ型・少人数。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced Grade C／180以上、C2 Proficiency Grade C／180以上。出典：<a href="https://www.ln.edu.hk/admissions/ug/f/upload/393/Admission%20Information_International%20Qualifications.pdf">嶺南大学公式PDF</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（相対的）</span><span><b>シンガポール社会科学大学 SUSS</b><span class="meta">IELTS 6.5／S$18,000〜35,000レンジの資料あり（要確認）／直接出願。NUS/NTUとは別次元の競争率ですが、「安全」と保証はできません。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced：180。出典：<a href="https://www.suss.edu.sg/admissions/application-process/eligibility/part-time-undergraduate-admission-criteria/english-language-proficiency-courses">SUSS公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全（相対的）</span><span><b>シンガポール工科大学 SIT</b><span class="meta">IELTS 6.5／S$18,000〜35,000レンジの資料あり（要確認）／直接出願。NUS/NTUとは別次元の競争率ですが、「安全」と保証はできません。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiencyを認可（Scale数値の指定なし）。出典：<a href="https://sitcorptemp.prod.acquia-sites.com/sites/default/files/2026-04/Application%20International%20Guide_06042026.pdf">SIT公式ガイド</a></span></span></div>
    </div></details>

    <details class="country"><summary>マレーシア ― 分校で親大学の学位を、8か国中最安水準の学費で</summary><div class="country-body">
      <p class="country-note">制度の要点：各大学へ直接出願。本校と同一学位が授与される海外分校（Monash、Nottingham、Southampton等）が中核で、学位は3年制が中心です。ツイニング／編入型（マレーシアで1〜2年→米英豪へ編入）もあり、総額を大きく下げられます。日本の高校卒業資格の扱いは校によりファウンデーション（MUFY等）を挟む場合があるため要確認です。2025年7月以降、留学生の学費等に6％のサービス税がかかる旨をMonash Malaysia公式が案内しています。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>Monash University Malaysia（親大学 QS =36位）</b><span class="meta">IELTS 6.5（各バンド6.0）／留学生 RM48,480〜69,120、ビジネス例 RM51,840（約180万円）。医学は約RM134,880と別格／直接出願。本校（豪州）へのキャンパス移籍制度もあります。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency 176・各169（3年以内）。出典：<a href="https://www.monash.edu.my/study/entry-requirements/english/tests">Monash Malaysia公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>University of Nottingham Malaysia（親大学 QS 97位）</b><span class="meta">IELTS 6.0〜6.5（学部別）／BA例 MYR 58,000（約200万円）／直接出願、同大ファウンデーション経由もあり。</span><span class="meta">ケンブリッジ：<b>使えない（マレーシア校公式一覧に記載なし）</b> ― 一覧には「網羅的ではない」との注記があり、英国本校の換算表にはCAE/CPEの等価スコアが掲載されているため、出願可否はマレーシア校への直接確認を推奨します。出典：<a href="https://www.nottingham.edu.my/ugstudy/course/computer-science-bsc-hons">Nottingham Malaysia公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>University of Southampton Malaysia（親大学 QS 87位）</b><span class="meta">必要IELTS・年間学費は本調査では<b>未検証</b>（工学系中心、要確認）／直接出願。ジョホール（イスカンダル）所在、工学・CS中心。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 本校公式の認可試験一覧（2026/27入学）にC1 Advanced／C2 Proficiencyを明記。必要スコアはコース別バンド制（例：Band G＝C1 Advanced 185・各176）。出典：<a href="https://www.southampton.ac.uk/my/undergraduate/apply/english_language_requirements.page">Southampton Malaysia公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>Taylor's University（QS 253位、マレーシア私大トップ級）</b><span class="meta">IELTS 5.0〜6.0（プログラム別）／約US$11,300／年（約170万円）／直接出願。ツイニング／米編入プログラム（ADTP）が代表的な受け皿です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― 公式プログラムページに「Cambridge English」を明記（必要スコアはプログラムにより異なり、ページ上は数値非公開）。出典：<a href="https://university.taylors.edu.my/en/study/explore-all-programmes/business/undergraduate/bachelor-of-accounting-and-finance.html">Taylor's公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>Sunway University</b><span class="meta">必要IELTSは本調査では<b>未検証</b>（Monash提携MUFYの受け皿）／留学生 US$9,733／年（約150万円）の例／直接出願。MUFY経由でMonash進学も可能です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― B2 First／C1 Advanced／C2 Proficiency等で最低160（IELTS 5.5相当プログラム。要件はプログラムにより異なります）。出典：<a href="https://sunwayuniversity.edu.my/school-of-medical-life-sciences/courses/bachelor-of-nursing-honours/">Sunway公式</a></span></span></div>
    </div></details>

    <details class="country"><summary>ニュージーランド ― 全8大学がIELTS 6.0標準。入口の英語ハードルが最も均一で低い国</summary><div class="country-body">
      <p class="country-note">制度の要点：学部は3年制（工学・専門職は4年）、各大学へ直接出願。日本の高校卒業については、B平均程度で学位レベル入学を認める換算例がある一方、大学・学部によりファウンデーション（Taylors／UP Education等、8か月〜1年）を求められる場合があるため、志望校のJapan換算表の確認が前提です。治安は良好で、生活費はオークランド以外は比較的抑えられます。卒業後の現地就職市場は小さい点には注意が必要です。</p>
      <div class="ov-row"><span class="lv">挑戦</span><span><b>オークランド大学（QS 65位、NZ No.1）</b><span class="meta">IELTS 6.0（各バンド5.5）／NZ$42,236〜60,910（約380万〜550万円）／直接出願、ファウンデーション経由もあり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced 169・各162以上／C2 Proficiency 169・各162以上（学部標準）。出典：<a href="https://www.auckland.ac.nz/assets/study/applications-and-admissions/entry-requirements/undergraduate-entry-requirements/undergraduate-english-language-requirements/2026-UG-English-language-requirement.pdf">オークランド大学公式PDF</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>ビクトリア大学ウェリントン（QS =240位）</b><span class="meta">IELTS 6.0／NZ$31,711のプログラム例〜40,000前後（約285万〜360万円）／直接出願。首都所在、法・公共政策・人文に強い大学です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency 169以上・各162以上。出典：<a href="https://www.wgtn.ac.nz/international/applying/entry-requirements/english-language/set-externally">Victoria公式</a></span></span></div>
      <div class="ov-row"><span class="lv fit">適正</span><span><b>カンタベリー大学（QS 261位）</b><span class="meta">IELTS 6.0／NZ$36,483（約330万円）／直接出願。クライストチャーチ所在、工学に強い大学です。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced／C2 Proficiency 最低169・各162以上（2年以内、1回の受験で達成）。出典：<a href="https://www.canterbury.ac.nz/study/getting-started/admission-and-enrolment/enrolment-topics/english-language-proficiency/english-language-requirements">Canterbury公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>ワイカト大学（QS =281位）</b><span class="meta">IELTS 6.0／NZ$36,363（約330万円）／直接出願。ハミルトン所在、生活費が安めです。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced 169・各162以上／C2 Proficiency 169・各162以上（一部プログラムページではB2 First 169・各162も記載）。出典：<a href="https://www.waikato.ac.nz/about/calendar/admission/english-language-requirements/">Waikato公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>AUT オークランド工科大学（QS =410位）</b><span class="meta">IELTS 6.0（各バンド5.5）／ビジネス NZ$39,122（約350万円）／直接出願、ファウンデーション経由もあり。</span><span class="meta">ケンブリッジ：<b>使える</b> ― C1 Advanced 169・各162以上（健康科学系などIELTSが必須のプログラムあり）。出典：<a href="https://www.aut.ac.nz/study/entry-requirements/english-language-requirements/bachelors-degrees">AUT公式</a></span></span></div>
      <div class="ov-row"><span class="lv safe">安全</span><span><b>マッセイ大学（QS =230位）</b><span class="meta">IELTS 6.0／年間学費は本調査では<b>金額未検証</b>／直接出願。3キャンパス＋通信の伝統があり、農学・獣医・航空等に特色があります。</span><span class="meta">ケンブリッジ：<b>使える</b> ― B2 First／C1 Advanced／C2 Proficiencyのいずれかで169・各162以上（学部標準）。出典：<a href="https://www.massey.ac.nz">Massey公式</a></span></span></div>
    </div></details>
  </section>

  <!-- support -->
  <section aria-labelledby="sup-h">
    <div class="sec-head">
      <div class="no">SUPPORT</div>
      <h2 id="sup-h">挑戦を支える、学校の仕組み</h2>
      <p>「検定はお金がかかる」という心配が、挑戦の遅れにつながらないように。費用の負担をできるだけ小さくする仕組みにしています。</p>
    </div>
    <div class="support">
      <div class="card sup">
        <div class="yen">校内受験</div>
        <h3>高1・高2のケンブリッジは学校で</h3>
        <p>検定の会場は通い慣れた校舎です。移動や初めての会場の不安なく、実力を測ることに集中できます。</p>
      </div>
      <div class="card sup free">
        <div class="yen">実質0円</div>
        <h3>ケンブリッジの受験料は全額補助</h3>
        <p>学校が受験料を肩代わりし、東京私学財団へ申請して補助を受ける仕組みのため、生徒・保護者の皆さまが受験料を負担することは実質的にありません。</p>
      </div>
      <div class="card sup">
        <div class="yen">約15,000円</div>
        <h3>高3のIELTSは団体申込＋補助</h3>
        <p>個人で手続きする負担を減らし、学校の団体申込で受験できます。受験料のうち約15,000円分を学校が補助します。</p>
      </div>
    </div>
    <div class="card flow">
      <h3>ケンブリッジの「実質無料」は、こういう仕組みです</h3>
      <ol>
        <li><b>1. 学校が立て替える</b>受験料は、まず学校が肩代わりします。ご家庭から受験料を集めることはありません。</li>
        <li class="arrow" aria-hidden="true">→</li>
        <li><b>2. 財団へ申請する</b>学校が東京私学財団へ補助を申請し、受験料分の補助を受けます。</li>
        <li class="arrow" aria-hidden="true">→</li>
        <li><b>3. だから実質無料</b>補助で受験料がまかなわれるため、生徒・保護者の負担は実質0円になります。</li>
      </ol>
    </div>
  </section>

  <!-- faq (merged from both versions: first + second) -->
  <section class="faq" aria-labelledby="faq-h">
    <div class="sec-head">
      <div class="no">QUESTIONS</div>
      <h2 id="faq-h">よくあるご質問</h2>
      <p>入学直後に、よくいただく質問をまとめました。</p>
    </div>
    <details>
      <summary>中学で英検をほとんど受けてきませんでした。大丈夫ですか？</summary>
      <p>大丈夫です。むしろ、そういう生徒の皆さんにこそ、この仕組みを使ってほしいと考えています。大切なのは、<strong>高1の早い時期に一度測って現在地を知ること</strong>。受験の時期が遅れるほど、残りの機会は少なくなります。校内受験で実質無料のケンブリッジは、その最初の一歩に最適です。</p>
    </details>
    <details>
      <summary>中学から上がってきた生徒と差がついてしまいませんか？</summary>
      <p>校内受験と団体申込は、高校から入学した生徒も同じ条件で使える仕組みです。高1の最初の受験で現在地を知ることが出発点になります。早く始めるほど伸ばす期間が長くなるため、入学直後から機会を逃さないことが大切です。</p>
    </details>
    <details>
      <summary>ケンブリッジ英語検定は、本当に無料なのですか？</summary>
      <p>はい。<strong>受験料は全額補助</strong>です。学校が受験料を肩代わりし、東京私学財団へ申請して補助を受ける仕組みのため、生徒・保護者の皆さまに受験料をご負担いただくことは実質的にありません。高1・高2の両年とも対象です。</p>
    </details>
    <details>
      <summary>費用の負担はどのくらいですか？</summary>
      <p>高1・高2のケンブリッジ英語検定は、受験料が全額補助のため<strong>実質無料</strong>です。高3のIELTSについては、受験料のうち約15,000円分を学校が補助し、団体申込で受験できます。各検定の実施時期などの詳細は、学年ごとの案内でお知らせします。</p>
    </details>
    <details>
      <summary>IELTSの補助について教えてください。</summary>
      <p>高3では、IELTSを学校の<strong>団体申込</strong>で受験できます。受験料のうち<strong>約15,000円分を学校が補助</strong>します（全額補助ではありません）。受験時期は出願先のスケジュールに合わせて調整できます。</p>
    </details>
    <details>
      <summary>なぜ、大学入試に向けて英検を勧めるのですか？</summary>
      <p>理由は大きく三つあります。<strong>（1）何度も挑戦でき、一度受かればよいこと。</strong>通常の入試は当日の一回の試験で決まるリスクがありますが、英検は年に数回あり、高1から数えれば機会は多く、一度合格すればその級を入試で活用できます。<strong>（2）級ごとにステップアップできること。</strong>レベルが分かれているため、学習の段階に合った目標を置きやすくなっています。<strong>（3）四技能が測られること。</strong>リーディング・リスニングに加えてライティングとスピーキングも評価されるため、総合的な英語力を伸ばす目標になります。英検で準1級・1級を取っていれば、四技能が測られた実績として、実際のコミュニケーションで力を発揮できる裏付けの一つにもなり得ます。もっとも、<strong>社会の中で英語を使える力を測る試験の作りという点では、ケンブリッジ英語検定やIELTSの方が優れている面もあり</strong>、本校では英検だけでなくケンブリッジでも力を測る組み合わせにしています。</p>
    </details>
    <details>
      <summary>英検とは何が違うのですか？（英検との関係）</summary>
      <p>英検は、本校が学習の目安の一つとして大切にしている検定です。国内入試での活用が広く、級という分かりやすい目標にもなります。ケンブリッジとIELTSは、授業で育てた力を<strong>世界共通の物差し（ケンブリッジ英語スケール／CEFR）で測り直し、進路に使えるスコアへつなげる</strong>ための仕組みです。日々の学びの中で英検を目標の一つにし、節目の確認はケンブリッジ、出願の仕上げはIELTS——どちらか一方ではなく、組み合わせて使います。</p>
    </details>
    <details>
      <summary>国内大学しか考えていません。ケンブリッジやIELTSは必要ですか？</summary>
      <p>IELTSは、国内進学だけを考える場合は基本的に不要です。必要なのは、日々の授業を中心に、英検も目標の一つとして取り組むことです。一方ケンブリッジは、<strong>実質無料で校内で受けられ、自分の伸びを世界共通の物差しで確認できる</strong>ため、国内志望の生徒にも意味があります。英検の級だけでは見えにくい「4技能のバランス」や「あと少しで次の段階」という現在地が、スコアで分かります。使える国内大学があれば、その実績も提出できます。</p>
    </details>
    <details>
      <summary>英検は、大学入試で具体的にどう効くのですか？</summary>
      <p>大学によって形は異なりますが、主な使い方は<strong>出願資格</strong>（一定の級・スコアがないと出願できない）、<strong>得点換算</strong>（英語の試験を満点などに換算する）、<strong>加点</strong>、<strong>英語試験の免除</strong>です。対象となる級やスコア、利用できる学部・入試方式は大学ごとに違います。大切なのは、高3になってから慌てるのではなく、<strong>高1・高2のうちに目標級まで届かせておくこと</strong>です。志望校が固まってきたら、各大学の募集要項で最新の条件を確認します。</p>
    </details>
    <details>
      <summary>志望する国内大学では、英検とケンブリッジのどちらが効きますか？</summary>
      <p>大学によって大きく異なります。このページの<strong>「国内大学での活用（対象25大学）」</strong>に、東京大学・京都大学、旧帝大、主要国公立、東京科学大学、早慶上理、GMARCH、東洋大学の25校について、英検とケンブリッジそれぞれの活用（区分・方法・必要水準）を出典付きでまとめました（2026年10月30日調査、2026年度入試＋公表済みの2027年度情報）。大まかな傾向は、私立は一般選抜での得点換算・みなし満点・加点が中心で、国公立の一般選抜で効くのは千葉大学・九州大学共創学部・東京都立大学の一部のみ、他は総合型・学校推薦型での出願要件や書類の参考が中心です。ケンブリッジが使えるのは25校中17校で、京都大学・一橋大学・横浜国立大学・慶應義塾大学・青山学院大学・東洋大学・東京科学大学では使えません（名古屋大学は未確認）。東京科学大学は英検についても、学士課程では一般選抜・総合型選抜とも活用がありません。制度は年度ごとに変わるため、出願の際は必ず最新の募集要項で確認してください。本校でも入試年度ごとに再確認し、この一覧を更新します。</p>
    </details>
    <details>
      <summary>海外大学のリストは、どう見ればよいですか？ケンブリッジだけでも出願できますか？</summary>
      <p>このページの<strong>「海外大学リスト」</strong>では、8か国・地域の大学を「挑戦（IELTS 7.0前後）／適正（6.5）／安全（6.0〜6.5、またはファウンデーション経由）」の3段階で整理し、各大学の必要IELTS・年間学費の目安・出願ルートを示しています（2026年10月30日調査）。ケンブリッジについては、50大学・ルートを公式ページで1校ずつ確認した結果、<strong>使えるのは41、使えないのは7、未確認は2</strong>でした。使える大学でも多くはC1 Advanced以上（Scale 169〜185）を要求し、B2 Firstで足りるのは例外です。米国ではUCLA・パデューなど使えない大学も多いため、海外の本命は原則として高3のIELTSで仕上げ、ケンブリッジは使える大学で併用する、というのが本校の考え方です。また英国は日本の高卒だけでは原則直接入学できずファウンデーションが標準、オランダの研究大学（WO）も日本の高卒（HAVO相当）だけでは直接入れないなど、国ごとの制度の壁がある点に注意してください。</p>
    </details>
    <details>
      <summary>大学リストの情報は、いつのものですか？古くなりませんか？</summary>
      <p>国内・海外とも<strong>2026年10月30日時点の調査</strong>で、国内は2026年度入試と公表済みの2027年度情報、海外はQS2026や各大学の公式ページに基づきます。入試制度・必要スコア・学費・ビザ制度は年度ごとに変わるため、<strong>本校では入試年度ごとに各大学の最新要項・公式ページで再確認し、この資料を定期的に更新します</strong>。確認できなかった項目は推測で埋めず「未確認」と明記しています。出願を決めた段階では、必ず志望大学の最新の公式情報で最終確認をしてください。</p>
    </details>
    <details>
      <summary>海外大学に進むかどうか、まだ決まっていなくても意味がありますか？</summary>
      <p>あります。むしろ本校の考え方は、最初から海外を本命にすることではありません。<strong>主体は国内大学で、まずは日々の授業で力を作る</strong>ことが先です。英検は、その過程での目標の一つです。その力が育てば、国内入試に使えるだけでなく、東洋大学など日本の大学へ進学した後の留学や、海外大学への挑戦という「上乗せ」も選べるようになります。進路が固まっていない入学直後だからこそ、まず基礎を作っておくことに意味があります。</p>
    </details>
  </section>

  <div class="closing">
    <h2>入学の春に、最初の一歩を。</h2>
    <p>目指すのは、まず<strong>日本の大学</strong>です。その入試で広く活用される英検も目標の一つにしながら、高1で現在地を知り、高2で一段上を目指し、高3で出願の力に変える。その積み重ねは、高3になってから慌てて作れるものではありません。</p>
    <p>そして、力が育った先には、進学後の留学や海外大学という<strong>上乗せの扉</strong>も開きます。本校は、その積み重ねを仕組みで支えます。<strong>校内で測り、学校の窓口で申し込み、補助を受けて挑戦する。</strong>進路の主体を見失わず、一歩ずつ——それが、本校の検定への向き合い方です。</p>
  </div>

  <div class="pdf-dl">
    <span class="t">配布用PDF</span>
    <span class="d">このページの内容をすべて展開してA4判にまとめた配布版です（全35ページ）。ストーリー、3学年分のロードマップ、英検を勧める理由、費用の仕組み、よくある質問に加え、国内25大学での英検・ケンブリッジ活用一覧と、海外大学リスト（8か国・地域）、日本の大学の学費との比較もすべて含みます。大学リストは2026年10月30日調査の内容で、本校では定期的に更新します。</span>
    <a class="btn" href="https://drive.google.com/file/d/1RCDCfrTzSqNMBSAhBHhvBnOLmzves1Ez/view" download>PDFをダウンロード（A4・全35ページ）</a>
  </div>

  <footer>
    <p>東洋大学京北高等学校 ― 英語教育の仕組みのご案内（国際教育推進部のストーリー）</p>
    <p>※ 英検の級とCEFRの対応、ケンブリッジ英語スケール（CES）とIELTSの換算は目安です。各大学が受け付ける検定・必要な級やスコア、活用の形（出願資格・得点換算・加点など）は大学・学部・入試方式ごとに異なります。出願の際は各大学の募集要項・公式発表で必ずご確認ください。検定の実施時期・受験料・補助の詳細は、学年ごとの案内でお知らせします。</p>
    <p>※ 国内25大学・海外大学のリストは2026年10月30日時点の調査に基づきます（国内：各大学の公式募集要項・公式FAQを最優先し、河合塾・旺文社パスナビで裏付け／海外：各大学の公式英語要件・出願要件ページで確認）。数値は代表例・概数で、学部・プログラムで異なります。「未確認」とした項目は推測で埋めていません。本校では入試年度ごとに最新情報で再確認し、定期的に更新します。</p>
  </footer>
</main>`;

const STORY_HTML2 = `
<div class="wrap">

  <header class="hero">
    <div class="hero-kicker">東洋大学京北中学高等学校　国際教育推進部</div>
    <h1>世界に<span class="accent">視野</span>を広げる</h1>
    <p class="en">Widening Our View of the World</p>
    <p class="lead">本校の国際教育には、2つの物語があります。英語の力の伸びを語る「英語の道のり」と、もう1つがこのページです。<strong>行く・迎える・つながる</strong>経験を通して、生徒の視野を日本の中だけに閉じないこと。それが、本校の国際教育が目指すものです。</p>
    <svg class="route" viewBox="0 0 840 90" width="100%" height="90" aria-hidden="true">
    <path d="M10,78 C 200,20 420,86 620,34 S 800,26 830,20" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round" opacity=".65"/>
    <circle cx="10" cy="78" r="5" fill="#0f766e"/>
    <circle cx="300" cy="52" r="4" fill="#0f766e" opacity=".7"/>
    <circle cx="560" cy="48" r="4" fill="#0f766e" opacity=".7"/>
    <circle cx="830" cy="20" r="6" fill="#c07f1f"/>
  </svg>
    <div class="pdf-dl">
      <span class="t">配布用PDF</span>
      <span class="d">印刷して配れるA4版も用意しました。プログラムの段階と、費用・募集時期の目安まで含めた全6ページです。</span>
      <a class="btn" href="https://drive.google.com/file/d/1D0qIxUxb-v5jkbFfLGuAv5__HwyIz3R7/view" download>PDFをダウンロード（A4・全6ページ）</a>
    </div>
    <div class="hero-band">
      <p class="big">英語は、ゴールではなく手段。<br>世界の中で自分の考えを持ち、異なる文化や考え方を持つ人々と向き合える人に。</p>
      <p class="small">検定のスコアは力の物差しです。しかし本当のゴールは、生徒が世界へ一歩を踏み出し、自分の言葉で語れるようになることです。</p>
    </div>
    <div class="quote">
      <p><strong>国際人の条件</strong></p>
      <p>世界共通語である英語が話せること。</p>
      <p>国際的な視野を持つこと（少なくとも、外国に住む友達や仕事相手・仕事仲間がいること）。</p>
    </div>
    <div class="facts">
      <div class="fact"><div class="num">中3<small>・全員</small></div><div class="lbl">中学の集大成として、全員がカナダ修学旅行へ</div></div>
      <div class="fact"><div class="num">6<small>年間</small></div><div class="lbl">中1のキャンプから長期留学まで、段階を追って世界へ</div></div>
      <div class="fact hl"><div class="num">オランダ</div><div class="lbl">看板プログラム。英語でプレゼンテーションと哲学対話</div></div>
      <div class="fact"><div class="num">1<small>年間</small></div><div class="lbl">アイルランドの現地校に身を置く長期留学（第1期生は2026年出発）</div></div>
    </div>
  </header>

  <section aria-labelledby="why-h">
    <div class="sec-head">
      <div class="no">01</div>
      <h2 id="why-h">なぜ、生徒を「外へ」連れ出すのか</h2>
    </div>
    <div class="story">
      <div class="card main">
        <p>本校の教育のテーマは、<strong>「幸福な社会の実現」</strong>です。未来の社会を考え、新しい価値を生む発想力を持った生徒を育てる。そのためには、教室の中だけでは足りません。生徒を外へ、世界へ連れ出すことが必要です。</p>
        <p>プログラムは、距離と深さの段階になっています。国内での国際交流から始まり、短期の海外プログラム、そして長期の留学へ。積み上げた経験と力は、やがて一つの姿になります。</p>
        <p>英語の力の伸びと進路については、もう1つの物語<strong>「英語の道のり」</strong>でご紹介しています。こちらは、経験と視野の物語です。</p>
      </div>
      <div class="side">
        <h3>この物語のキーワード</h3>
        <ul>
          <li><b>行く</b> ― 段階を追って、海外へ</li>
          <li><b>迎える</b> ― 海外の学生や訪問者を校内に</li>
          <li><b>つながる</b> ― オンライン交流で、遠くの学校と</li>
          <li><b>英語は手段</b> ― 自分の考えを伝えるために</li>
        </ul>
      </div>
    </div>
  </section>

  <section aria-labelledby="steps-h">
    <div class="sec-head">
      <div class="no">02</div>
      <h2 id="steps-h">段階を追って、世界へ</h2>
      <p>入口は国内にあります。全員で経験する行事と、希望者が挑むプログラムを組み合わせ、無理なく一歩ずつ進みます。</p>
    </div>
    <div class="stages">
      <div class="stage">
        <div class="when"><div class="grade">中1</div><div class="kind">全員</div></div>
        <div class="body">
          <span class="tag">国内・英語キャンプ</span>
          <h3>フレッシュマン・イングリッシュ・キャンプ</h3>
          <p>留学生と少人数のグループで英語で過ごし、異文化理解に触れる、国際教育の入口です。</p>
        </div>
      </div>
      <div class="stage">
        <div class="when"><div class="grade">中2</div><div class="kind">全員・希望者</div></div>
        <div class="body">
          <span class="tag">国内・英語キャンプ</span>
          <h3>ブーストアップ・イングリッシュ・キャンプ（ブリティッシュヒルズ）</h3>
          <p>中1の経験を受けて、英語で過ごす力をもう一段伸ばします。TOKYO GLOBAL GATEWAY での事前学習も経て、中3のカナダへつなげます。</p>
          <p style="margin-top:8px"><span class="tag">希望者・海外</span></p>
          <h3>アイルランドサマープログラム（中2・中3）</h3>
          <p>ダブリンの語学学校で、ヨーロッパの生徒との混成クラスに学び、ホームステイをします。英語の学習と異文化体験に加えて、アイルランド1年留学のイメージをつかむ機会にもなります。</p>
        </div>
      </div>
      <div class="stage">
        <div class="when"><div class="grade">中3</div><div class="kind">全員</div></div>
        <div class="body">
          <span class="tag">海外・修学旅行</span>
          <h3>カナダ修学旅行</h3>
          <p>「中学最終学年として英語学習の集大成」。ホームステイと現地校との交流で、英語を使った生のコミュニケーションを経験し、異文化理解と今後の学習意欲につなげます。</p>
        </div>
      </div>
      <div class="stage">
        <div class="when"><div class="grade">高1・高2</div><div class="kind">希望者</div></div>
        <div class="body">
          <span class="tag">希望者・海外</span>
          <h3>オレゴンサマープログラム</h3>
          <p>他国の家庭で暮らして、日常英会話の力を伸ばすプログラムです。異文化理解を深めながら日本文化を相対的に見る視点を養い、他国の文化に敬意を払う態度を育てます。</p>
        </div>
      </div>
      <div class="stage flag">
        <div class="when"><div class="grade">高校</div><div class="kind">希望者</div></div>
        <div class="body">
          <span class="tag">看板プログラム</span>
          <h3>オランダプログラム</h3>
          <p>本校の国際教育の看板であり、目指す姿の最終ゴールのイメージです。語学研修でも、観光でも、ホームステイ体験でもありません。生徒は「2050年問題」をテーマに英語でプレゼンテーションをし、現地の講師や学生と哲学対話をします。自分の考えを持ち、異なる価値観を持つ相手と英語で対話できること。他のプログラムで積み上げた経験と力が、ここで一つの姿になります。</p>
        </div>
      </div>
      <div class="stage">
        <div class="when"><div class="grade">高校</div><div class="kind">希望者</div></div>
        <div class="body">
          <span class="tag">長期留学</span>
          <h3>アイルランド1年留学</h3>
          <p>現地の高校の「トランジションイヤー」（入試に縛られず、探究や職場体験をする移行学年）に1年間身を置きます。国際経験と、自立・挑戦の機会をつくる留学です。英語力の到達目標は、ケンブリッジ英語検定でB2、英検で準1級相当。第1期生2名が2026年に出発しました。</p>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="welcome-h">
    <div class="sec-head">
      <div class="no">03</div>
      <h2 id="welcome-h">迎える、つながる</h2>
      <p>行くだけではありません。校内にいながら、異なる文化や人の考え方に触れる機会も大切にしています。</p>
    </div>
    <div class="duo">
      <div class="card">
        <h3>迎える</h3>
        <p>香港都会大学の学生の訪問を受け入れるなど、海外の大学や学校から訪問者が来校し、生徒と交流することがあります。迎える側になることで、自分の学校や文化を相手の目で見直す経験にもなります。</p>
      </div>
      <div class="card">
        <h3>つながる</h3>
        <p>インドネシアの高校とは、オンラインでの交流を行い、将来の相互訪問へつなげる構想を進めています。距離があっても、つながり続けることで視野は広がります。</p>
      </div>
    </div>
  </section>

  <section aria-labelledby="change-h">
    <div class="sec-head">
      <div class="no">04</div>
      <h2 id="change-h">生徒に起きること</h2>
    </div>
    <div class="quote">
      <p class="q">「オランダに帰りたい」――生徒のこの言葉が、この仕事を続ける理由です。</p>
      <p>オランダでの夜の振り返りでは、生徒の「心のドア」が少しずつ開き、普段は恥ずかしくて言えないことを語り始め、涙する生徒もいます。現地で英語が通じ、歓迎されたという経験は、新しいことに挑むときの「根拠なき自信」になります。数字では測れないこの変化こそ、国際教育の成果だと私たちは考えています。</p>
    </div>
  </section>

  <section aria-labelledby="join-h">
    <div class="sec-head">
      <div class="no">05</div>
      <h2 id="join-h">参加のしかた</h2>
    </div>
    <div class="card" style="padding:28px">
      <h3 class="subh">募集の時期（目安）</h3>
      <p style="color:var(--ink2)">希望者向けの海外研修（アイルランドサマープログラム、オレゴンサマープログラム、オランダ）は、例年、<b>2月末に告知</b>し、<b>3月に募集説明会</b>、<b>4月中旬に申込締切</b>という流れです（新入生・高校からの入学者は4月下旬が締切です）。オランダプログラムは、この後に面接（4〜5月）があり、参加者は5月に決まります。アイルランド1年留学は、<b>中学3年の6月</b>に募集説明会を開き、夏にかけて選考します。全員で参加する行事（中1・中2の英語キャンプ、中3のカナダ修学旅行）は学年の行事として実施するため、募集はありません。</p>
      <h3 class="subh">費用の目安（生徒1人あたり）</h3>
      <table class="costs">
        <tr><th>中1 イングリッシュ・キャンプ（全員）</th><td class="amt">約4.8万円</td><td>諸経費として徴収します</td></tr>
        <tr><th>中2 イングリッシュ・キャンプ（全員）</th><td class="amt">約7.6万円</td><td>ブリティッシュヒルズでの実施</td></tr>
        <tr><th>中3 カナダ修学旅行（全員）</th><td class="amt">積立金で徴収</td><td>燃油価格の高騰などにより、追加の徴収をお願いする場合があります（2026年度は1人4万円）</td></tr>
        <tr><th>アイルランドサマープログラム（中2・中3）</th><td class="amt">約55〜57万円</td><td>燃油サーチャージ・海外保険は別途</td></tr>
        <tr><th>オレゴンサマープログラム（高1・高2）</th><td class="amt">約63〜66万円</td><td>参加人数により変動。燃油サーチャージ・海外保険は別途</td></tr>
        <tr><th>オランダプログラム（高校）</th><td class="amt">60万円台</td><td>哲学対話と英語プレゼンテーションの看板プログラム</td></tr>
        <tr><th>アイルランド1年留学（高1）</th><td class="amt">総額 約550万円</td><td>東京都私学財団の留学助成（1人155万円）があり、実質の負担は約400万円が目安です</td></tr>
      </table>
      <p class="note">金額は2026年度の実績（アイルランド1年留学は2027〜28年度の概算）です。為替や燃油価格などにより年度ごとに変動します。正確な金額は、各プログラムの募集説明会でご案内します。</p>
    </div>
  </section>

  <section class="faq" aria-labelledby="faq-h">
    <div class="sec-head">
      <div class="no">06</div>
      <h2 id="faq-h">よくあるご質問</h2>
    </div>
    <details>
      <summary>英語が得意でなくても参加できますか</summary>
      <p>プログラムは段階を追う設計で、入口は全員で参加する国内の行事です。経験を積みながら進むので、最初から高い英語力が必要なわけではありません。英語の力の伸びの目安は「英語の道のり」のページでご紹介しています。</p>
    </details>
    <details>
      <summary>希望者向けプログラムの募集はいつありますか</summary>
      <p>海外研修（アイルランドサマープログラム、オレゴンサマープログラム、オランダ）は、例年2月末の告知、3月の募集説明会、4月中旬の申込締切です。アイルランド1年留学は中学3年の6月に募集説明会を開きます。詳しくは「参加のしかた」をご覧ください。</p>
    </details>
    <details>
      <summary>ホームステイや現地での生活が不安です</summary>
      <p>出発前には事前の指導やオリエンテーションを行い、現地での生活や安全面について準備します。現地では引率教員が同行し、学校と連絡を取り合える体制を整えます。</p>
    </details>
    <details>
      <summary>費用はどのくらいかかりますか</summary>
      <p>目安として、短期の海外研修は55万円台〜60万円台、国内の英語キャンプは5万円前後〜8万円程度です。アイルランド1年留学は総額約550万円で、東京都私学財団の助成（1人155万円）により実質の負担は約400万円が目安です。プログラムごとの内訳は「参加のしかた」の表をご覧ください。年度により変動するため、正確な金額は募集説明会でご案内します。</p>
    </details>
  </section>

  <div class="closing">
    <h2>世界は、教室の外に広がっています。</h2>
    <p>生徒一人ひとりの「行ってみたい」が、未来を考える力になります。</p>
  </div>

  <footer class="foot">東洋大学京北中学高等学校　国際教育推進部</footer>
</div>
`;
